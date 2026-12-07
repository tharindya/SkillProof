import express from "express";
import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

import {
  getQuestions,
  getAssessment,
  listAssessments,
  validateAnswers,
  evaluateSubmission
} from "../services/evaluator.js";

import {
  getBlockchainStatus,
  anchorCredential,
  verifyOnBlockchain
} from "../services/blockchain.js";

import { issuerInfo, signCredential, verifySignedCredential, hashSignedCredential } from "../services/signature.js";

const router = express.Router();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dataDirectory = path.join(__dirname, "../data");

const credentialsFile = path.join(
  dataDirectory,
  "credentials.json"
);

let writeQueue = Promise.resolve();

async function loadCredentials() {
  await fs.mkdir(dataDirectory, { recursive: true });

  try {
    const data = await fs.readFile(credentialsFile, "utf8");
    const credentials = JSON.parse(data);

    if (!Array.isArray(credentials)) {
      throw new Error("Invalid credential database.");
    }

    return credentials;

  } catch (error) {
    if (error.code === "ENOENT") {
      return [];
    }

    throw error;
  }
}

function saveCredential(credential) {
  const operation = writeQueue.then(async () => {
    const credentials = await loadCredentials();

    credentials.push(credential);

    const temporaryFile = credentialsFile + ".tmp";

    await fs.writeFile(
      temporaryFile,
      JSON.stringify(credentials, null, 2)
    );

    await fs.rename(temporaryFile, credentialsFile);
  });

  writeQueue = operation.catch(() => {});

  return operation;
}

function createCredentialHash(credential) {
  const payload = JSON.stringify({
    version: credential.version,
    id: credential.id,
    holder: credential.holder,
    skill: credential.skill,
    proficiency: credential.proficiency,
    score: credential.score,
    summary: credential.summary,
    timestamp: credential.timestamp,
    issuer: credential.issuer,
    evaluationHash: credential.evaluationHash
  });

  return crypto.createHash("sha256")
    .update(payload)
    .digest("hex");
}

// API health check
router.get("/health", (req, res) => {
  res.json({
    status: "online",
    application: "SkillProof API",
    version: "3.1.0",
    aiModel: "qwen2.5-coder:1.5b"
  });
});

// Blockchain connection status
router.get("/blockchain/status", async (req, res) => {
  try {
    const status = await getBlockchainStatus();
    res.json(status);

  } catch (error) {
    res.status(503).json({
      connected: false,
      error: error.message
    });
  }
});

// Public assessment catalog and questions (no answer keys or rubrics).
router.get("/assessments", (req, res) => {
  res.json(listAssessments());
});

router.get("/assessment/questions", (req, res) => {
  const { language = "python", difficulty = "beginner" } = req.query;
  const questions = getQuestions(language, difficulty);
  if (!questions) return res.status(400).json({ error: "Unknown language or difficulty." });
  res.json(questions);
});

// Evaluate submission and issue credential
router.post("/assessment/submit", async (req, res) => {
  try {
    const { answers, holder, language, difficulty } = req.body ?? {};
    const assessment = typeof language === "string" && typeof difficulty === "string"
      ? getAssessment(language, difficulty) : null;
    if (!assessment) return res.status(400).json({ error: "Select a valid language and difficulty." });

    if (
      typeof holder !== "string" ||
      !holder.trim() ||
      holder.length > 120 ||
      !validateAnswers(answers, assessment)
    ) {
      return res.status(400).json({
        error: "A valid name and all seven assessment answers are required."
      });
    }

    console.log("Starting AI assessment...");

    const evaluation = await evaluateSubmission(answers, assessment);

    console.log(
      "AI score:",
      evaluation.aiEvaluation.score
    );

    console.log(
      "AI evaluation time:",
      evaluation.aiEvaluation.evaluationTimeMs,
      "ms"
    );

    if (!evaluation.passed) {
      return res.json({
        evaluation,
        credential: null,
        message:
          evaluation.requiresReview ? "Assessment requires review. No credential issued." : "Assessment completed. Passing requirements not achieved."
      });
    }

    const evaluationHash = crypto
      .createHash("sha256")
      .update(JSON.stringify(evaluation))
      .digest("hex");

    const credential = {
      version: 3,
      id: crypto.randomUUID(),
      holder: holder.trim(),
      skill: evaluation.skill,
      proficiency: evaluation.proficiency,
      score: evaluation.score,
      summary: evaluation.summary,
      timestamp: new Date().toISOString(),
      issuer: "SkillProof",
      evaluationHash,
      hash: ""
    };

    const chain = await getBlockchainStatus();
    credential.signedCredential = await signCredential(credential, evaluation, chain);
    credential.hash = hashSignedCredential(credential.signedCredential);

    console.log("Anchoring credential on blockchain...");

    credential.blockchain = await anchorCredential(
      credential.id,
      credential.hash
    );

    await saveCredential(credential);

    console.log(
      "Credential issued:",
      credential.id
    );

    console.log(
      "Transaction:",
      credential.blockchain.transactionHash
    );

    console.log(
      "Gas used:",
      credential.blockchain.gasUsed
    );

    res.status(201).json({
      evaluation,
      credential,
      message:
        "Credential successfully issued and anchored on blockchain."
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      error:
        "Assessment or blockchain issuance failed: " +
        error.message
    });
  }
});

// Public issuer key (no private material).
router.get("/issuer", async (req, res) => {
  try { res.json(await issuerInfo()); }
  catch { res.status(503).json({ error: "Issuer key unavailable." }); }
});

async function verifyPortable(token, local = null) {
  const signed = await verifySignedCredential(token);
  if (!signed.valid) return { valid:false, signatureValid:false, blockchainValid:null, localIntegrityValid:local ? false : null, message:signed.message };
  const p = signed.payload, s = p.credentialSubject;
  const localIntegrityValid = local ? (
    local.version === 3 && local.id === signed.credentialId && local.hash === signed.hash &&
    local.holder === s.holderName && local.skill === s.skill && local.proficiency === s.proficiency &&
    local.score === s.score && local.summary === s.summary && local.timestamp === p.validFrom &&
    local.evaluationHash === s.evaluationHash && local.issuer === "SkillProof"
  ) : null;
  const chain = await getBlockchainStatus();
  if (!chain.connected || String(chain.chainId) !== s.anchorChainId || chain.contractAddress?.toLowerCase() !== s.anchorContract) {
    return {valid:false,signatureValid:true,blockchainValid:false,localIntegrityValid,message:"Signed credential belongs to a different or unavailable registry."};
  }
  const blockchain = await verifyOnBlockchain(signed.credentialId, signed.hash);
  const valid = blockchain.valid === true && localIntegrityValid !== false;
  return {
    valid, signatureValid:true, blockchainValid:blockchain.valid, localIntegrityValid,
    credentialId:signed.credentialId, holder:s.holderName, skill:s.skill, proficiency:s.proficiency,
    score:s.score, hash:signed.hash, issuer:p.issuer, assessmentId:s.assessmentId,
    assessmentVersion:s.assessmentVersion, competencies:s.competencies, blockchain,
    message: valid ? "Issuer signature and Ethereum anchor verified." : "Credential integrity or blockchain verification failed."
  };
}

// Verify the submitted signed token, without reading credentials.json.
router.post("/verify/file", async (req, res) => {
  try { res.json(await verifyPortable(req.body?.signedCredential)); }
  catch(error) { console.error(error); res.status(503).json({valid:false,message:"Verification service unavailable."}); }
});

// Get a credential
router.get("/credentials/:id", async (req, res) => {
  try {
    const credentials = await loadCredentials();

    const credential = credentials.find(
      item => item.id === req.params.id
    );

    if (!credential) {
      return res.status(404).json({
        error: "Credential not found."
      });
    }

    res.json(credential);

  } catch (error) {
    res.status(500).json({
      error: "Could not retrieve credential."
    });
  }
});

// Verify credential integrity against blockchain
router.get("/verify/:id", async (req, res) => {
  try {
    const credentials = await loadCredentials();

    const credential = credentials.find(
      item => item.id === req.params.id
    );

    if (!credential) {
      return res.status(404).json({
        valid: false,
        message: "Credential not found."
      });
    }

    if (credential.version === 3) {
      return res.json(await verifyPortable(credential.signedCredential, credential));
    }

    if (credential.version !== 2 || !credential.blockchain) {
      return res.json({
        valid: false,
        message:
          "Legacy credential. This record was issued " +
          "before blockchain integration."
      });
    }

    const expectedHash = createCredentialHash(credential);

    const localIntegrityValid =
      expectedHash === credential.hash;

    const blockchainResult = await verifyOnBlockchain(
      credential.id,
      expectedHash
    );

    const valid =
      localIntegrityValid && blockchainResult.valid;

    res.json({
      valid,
      localIntegrityValid,
      blockchainValid: blockchainResult.valid,
      credentialId: credential.id,
      holder: credential.holder,
      skill: credential.skill,
      proficiency: credential.proficiency,
      score: credential.score,
      hash: credential.hash,
      blockchain: blockchainResult,

      message: valid
        ? "Credential successfully verified against Ethereum blockchain."
        : "Credential integrity or blockchain verification failed."
    });

  } catch (error) {
    console.error(error);

    res.status(503).json({
      valid: false,
      message:
        "Verification service unavailable: " + error.message
    });
  }
});

export default router;
