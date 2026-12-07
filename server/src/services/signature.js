import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const directory = fileURLToPath(new URL('../data/', import.meta.url));
const privateFile = path.join(directory, 'issuer-private.pem');
const publicFile = path.join(directory, 'issuer-public.pem');
export const ISSUER = 'http://localhost:5000/api/issuer';
const CONTEXT = 'https://www.w3.org/ns/credentials/v2';
const VOCAB = 'https://github.com/tharindya/SkillProof#';
const TERMS = Object.fromEntries(['SkillCredential','holderName','skill','proficiency','score','summary','evaluationHash','assessmentId','assessmentVersion','competencies','category','label','maxScore','percentage','anchorChainId','anchorContract'].map(k => [k, VOCAB + k]));
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const encode = x => Buffer.from(JSON.stringify(x)).toString('base64url');
export const hashSignedCredential = token => crypto.createHash('sha256').update(token, 'utf8').digest('hex');
const keyId = key => `${ISSUER}#${crypto.createHash('sha256').update(key.export({type:'spki',format:'der'})).digest('hex')}`;

async function readPublic() {
  const key = crypto.createPublicKey(await fs.readFile(publicFile));
  if (key.asymmetricKeyType !== 'ed25519') throw new Error('Issuer key must be Ed25519.');
  return key;
}

// Explicit initialization only. Never silently replace or regenerate existing keys.
export async function initializeIssuer() {
  await fs.mkdir(directory, { recursive:true });
  const exists = async p => { try { await fs.access(p); return true; } catch(e) { if(e.code === 'ENOENT') return false; throw e; } };
  const [hasPrivate,hasPublic] = await Promise.all([exists(privateFile), exists(publicFile)]);
  if (hasPrivate || hasPublic) {
    if (!hasPrivate || !hasPublic) throw new Error('Incomplete issuer key pair. Restore the missing key from backup; do not overwrite the existing key.');
    const key = await readPublic();
    const priv = crypto.createPrivateKey(await fs.readFile(privateFile));
    if (priv.asymmetricKeyType !== 'ed25519' || keyId(crypto.createPublicKey(priv)) !== keyId(key)) throw new Error('Issuer key pair does not match.');
    return {created:false, kid:keyId(key)};
  }
  const {privateKey,publicKey} = crypto.generateKeyPairSync('ed25519');
  await fs.writeFile(privateFile, privateKey.export({format:'pem',type:'pkcs8'}), {flag:'wx',mode:0o600});
  await fs.writeFile(publicFile, publicKey.export({format:'pem',type:'spki'}), {flag:'wx',mode:0o644});
  return {created:true,kid:keyId(publicKey)};
}

export async function issuerInfo() {
  const key = await readPublic();
  return {id:ISSUER, name:'SkillProof (local demo issuer)', keyId:keyId(key), publicKeyJwk:key.export({format:'jwk'}), algorithm:'Ed25519'};
}

export async function signCredential(credential, evaluation, chain) {
  const pub = await readPublic();
  const priv = crypto.createPrivateKey(await fs.readFile(privateFile));
  if (priv.asymmetricKeyType !== 'ed25519' || keyId(crypto.createPublicKey(priv)) !== keyId(pub)) throw new Error('Issuer key pair does not match.');
  if (!chain.connected || !chain.chainId || !/^0x[0-9a-f]{40}$/i.test(chain.contractAddress)) throw new Error('Blockchain registry unavailable.');
  const payload = {
    '@context':[CONTEXT,TERMS],
    id:`urn:uuid:${credential.id}`,
    type:['VerifiableCredential','SkillCredential'],
    issuer:ISSUER,
    validFrom:credential.timestamp,
    credentialSubject:{
      holderName:credential.holder, skill:credential.skill, proficiency:credential.proficiency,
      score:credential.score, summary:credential.summary, evaluationHash:credential.evaluationHash,
      assessmentId:evaluation.assessmentId, assessmentVersion:evaluation.assessmentVersion,
      competencies:evaluation.competencies,
      anchorChainId:String(chain.chainId), anchorContract:chain.contractAddress.toLowerCase()
    }
  };
  const header = {alg:'Ed25519',typ:'vc+jwt',cty:'vc',kid:keyId(pub)};
  const input = `${encode(header)}.${encode(payload)}`;
  const signature = crypto.sign(null, Buffer.from(input,'ascii'), priv).toString('base64url');
  return `${input}.${signature}`;
}

// Narrow local-demo verifier: only the configured issuer key and fixed signing profile.
// No user-provided public key, remote key URL, or unsigned credential is trusted.
export async function verifySignedCredential(token) {
  const invalid = message => ({valid:false,message});
  if (typeof token !== 'string' || token.length > 24000) return invalid('Invalid credential format.');
  const parts = token.split('.');
  if (parts.length !== 3 || parts.some(p => !/^[A-Za-z0-9_-]+$/.test(p))) return invalid('Malformed compact JWS.');
  let header, payload, signature;
  try {
    if(parts.some(p => Buffer.from(p,'base64url').toString('base64url') !== p)) return invalid('Invalid base64url encoding.');
    header = JSON.parse(Buffer.from(parts[0],'base64url').toString('utf8'));
    payload = JSON.parse(Buffer.from(parts[1],'base64url').toString('utf8'));
    signature = Buffer.from(parts[2],'base64url');
  } catch { return invalid('Malformed credential JSON.'); }
  const key = await readPublic();
  if (!header || header.alg !== 'Ed25519' || header.typ !== 'vc+jwt' || header.cty !== 'vc' || header.kid !== keyId(key) || Object.keys(header).some(k=>!['alg','typ','cty','kid'].includes(k)) || signature.length !== 64) return invalid('Unsupported signing profile or untrusted issuer key.');
  if (!crypto.verify(null,Buffer.from(`${parts[0]}.${parts[1]}`,'ascii'),key,signature)) return invalid('Issuer signature is invalid.');
  const s = payload?.credentialSubject;
  if (payload?.issuer !== ISSUER || !Array.isArray(payload['@context']) || payload['@context'][0] !== CONTEXT || !Array.isArray(payload.type) || !payload.type.includes('VerifiableCredential') || !payload.type.includes('SkillCredential') || typeof payload.id !== 'string' || !payload.id.startsWith('urn:uuid:') || !uuid.test(payload.id.slice(9)) || !s || typeof s.holderName !== 'string' || !s.holderName.trim() || typeof s.skill !== 'string' || !['Beginner','Intermediate','Advanced'].includes(s.proficiency) || !Number.isFinite(s.score) || s.score < 60 || s.score > 100 || !Array.isArray(s.competencies) || typeof s.assessmentId !== 'string' || typeof s.assessmentVersion !== 'string' || typeof s.summary !== 'string' || !/^[0-9a-f]{64}$/.test(s.evaluationHash) || !/^\d+$/.test(s.anchorChainId) || !/^0x[0-9a-f]{40}$/.test(s.anchorContract) || !Number.isFinite(Date.parse(payload.validFrom)) || Date.parse(payload.validFrom) > Date.now()) return invalid('Signed credential claims are invalid.');
  return {valid:true,payload,credentialId:payload.id.slice(9),hash:hashSignedCredential(token)};
}
