import { useEffect, useState } from "react";
import {
  ShieldCheck,
  BrainCircuit,
  Award,
  Code2,
  CheckCircle2,
  XCircle,
  ArrowRight,
  Loader2,
  Search,
  Copy,
  BookOpen,
  Download,
  Upload
} from "lucide-react";
import "./App.css";
import "./AssessmentUpgrade.css";

const API = "http://localhost:5000/api";
const LANGUAGES = { python: "Python Programming", java: "Java Programming", javascript: "JavaScript Programming", sql: "SQL and Databases" };
const LEVELS = ["beginner", "intermediate", "advanced"];
const CATEGORIES = { knowledge: "Technical knowledge", interpretation: "Code interpretation", debugging: "Debugging", practical: "Practical programming", reasoning: "Technical reasoning" };
const titleCase = value => value.charAt(0).toUpperCase() + value.slice(1);

function App() {
  const [language, setLanguage] = useState("python");
  const [difficulty, setDifficulty] = useState("beginner");
  const [questionState, setQuestionState] = useState(null);
  const assessmentKey = `${language}-${difficulty}`;
  const questions = questionState?.key === assessmentKey ? questionState.questions : [];
  const questionError = questionState?.key === assessmentKey ? questionState.error : null;
  const questionsLoading = questionState?.key !== assessmentKey;
  const [answers, setAnswers] = useState({});
  const [holder, setHolder] = useState("");
  const [evaluation, setEvaluation] = useState(null);
  const [credential, setCredential] = useState(null);
  const [verification, setVerification] = useState(null);
  const [verifyId, setVerifyId] = useState("");
  const [credentialFile, setCredentialFile] = useState(null);
  const [verificationMode, setVerificationMode] = useState("id");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [chain, setChain] = useState(null);
  const [page, setPage] = useState("dashboard");

  useEffect(() => {
    const controller = new AbortController();
    const key = `${language}-${difficulty}`;
    const query = new URLSearchParams({ language, difficulty });
    fetch(`${API}/assessment/questions?${query}`, { signal: controller.signal })
      .then(async response => {
        if (!response.ok) throw new Error("Could not load assessment.");
        const data = await response.json();
        if (!Array.isArray(data) || data.length !== 7) throw new Error("Invalid assessment questions.");
        return data;
      })
      .then(questions => { if (!controller.signal.aborted) setQuestionState({ key, questions, error: null }); })
      .catch(err => { if (!controller.signal.aborted) setQuestionState({ key, questions: [], error: err.message || "Backend unavailable." }); });
    return () => controller.abort();
  }, [language, difficulty]);

  const changeSelection = (nextLanguage, nextDifficulty) => {
    if (loading || (nextLanguage === language && nextDifficulty === difficulty)) return;
    setQuestionState(null);
    setLanguage(nextLanguage);
    setDifficulty(nextDifficulty);
    setAnswers({});
    setEvaluation(null);
    setCredential(null);
    setError("");
  };

  useEffect(() => {
    let active = true;
    const refresh = () => fetch(`${API}/blockchain/status`)
      .then(r => { if (!r.ok) throw new Error("Unavailable"); return r.json(); })
      .then(data => { if (active) setChain(data); })
      .catch(() => { if (active) setChain({ connected: false }); });
    refresh();
    const timer = setInterval(refresh, 10000);
    return () => { active = false; clearInterval(timer); };
  }, []);

  const submitAssessment = async () => {
    if (loading || questionsLoading || questions.length !== 7) return;
    if (!holder.trim()) {
      setError("Enter your name before submitting.");
      return;
    }

    if (questions.some(q => !String(answers[q.id] ?? "").trim())) {
      setError("Please answer all questions.");
      return;
    }

    setLoading(true);
    setError("");
    setEvaluation(null);
    setCredential(null);

    try {
      const response = await fetch(`${API}/assessment/submit`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ holder, language, difficulty, answers })
      });

      const data = await response.json();

      if (!response.ok) throw new Error(data.error);

      setEvaluation(data.evaluation);
      setCredential(data.credential);
      setPage("results");
    } catch (err) {
      setError(err.message || "Assessment submission failed.");
    } finally {
      setLoading(false);
    }
  };

  const verifyCredential = async () => {
    if (loading) return;
    setVerificationMode("id");
    if (!verifyId.trim()) {
      setError("Enter a credential ID.");
      return;
    }

    setLoading(true);
    setError("");
    setVerification(null);

    try {
      const response = await fetch(
        `${API}/verify/${encodeURIComponent(verifyId.trim())}`
      );

      const data = await response.json();
      if (!response.ok && response.status !== 404) throw new Error(data.message || data.error || "Verification unavailable");
      setVerification(data);
    } catch (err) {
      setError(err.message || "Could not connect to verification service.");
    } finally {
      setLoading(false);
    }
  };

  const downloadCredential = () => {
    if (credential?.version !== 3 || typeof credential.signedCredential !== "string") return;
    const file = new Blob([JSON.stringify({ signedCredential: credential.signedCredential }, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(file);
    const link = document.createElement("a");
    link.href = url;
    link.download = `SkillProof-${credential.id}.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const verifyCredentialFile = async () => {
    if (loading) return;
    setVerification(null);
    setVerificationMode("file");
    setError("");
    if (!credentialFile) { setError("Select a signed credential JSON file first."); return; }
    if (credentialFile.size > 65536) { setError("Credential file must be smaller than 64 KiB."); return; }
    setLoading(true);
    try {
      let data;
      try { data = JSON.parse((await credentialFile.text()).replace(/^\uFEFF/, "")); }
      catch { throw new Error("Invalid JSON credential file."); }
      const token = data?.signedCredential;
      if (typeof token !== "string" || token.length > 24000 || !token.trim()) {
        throw new Error("The file must contain a signedCredential JWS string.");
      }
      const response = await fetch(`${API}/verify/file`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ signedCredential: token })
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || result.error || "Verification service unavailable.");
      setVerification(result);
    } catch (err) {
      setError(err.message || "Could not verify credential file.");
    } finally {
      setLoading(false);
    }
  };

  const copyHash = async (hash) => {
    try {
      await navigator.clipboard.writeText(hash);
    } catch {
      setError("Could not copy hash. Please select it manually.");
    }
  };

  const resetAssessment = () => {
    setAnswers({});
    setEvaluation(null);
    setCredential(null);
    setError("");
    setPage("assessment");
  };

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">
            <ShieldCheck size={27} />
          </div>
          <div>
            <h2>SkillProof</h2>
            <span>Verified Skills Platform</span>
          </div>
        </div>

        <div className="nav-label">WORKSPACE</div>

        <button
          disabled={loading}
          className={`nav-item ${page === "dashboard" ? "active" : ""}`}
          onClick={() => setPage("dashboard")}
        >
          <BookOpen size={19} /> Dashboard
        </button>

        <button
          disabled={loading}
          className={`nav-item ${page === "assessment" ? "active" : ""}`}
          onClick={resetAssessment}
        >
          <Code2 size={19} /> Skill Assessment
        </button>

        <button
          disabled={loading}
          className={`nav-item ${page === "results" ? "active" : ""}`}
          onClick={() => setPage("results")}
        >
          <Award size={19} /> Results
        </button>

        <button
          disabled={loading}
          className={`nav-item ${page === "verification" ? "active" : ""}`}
          onClick={() => {
            setPage("verification");
            setError("");
          }}
        >
          <Search size={19} /> Verify Credential
        </button>

        <div className="sidebar-bottom">
          <ShieldCheck size={18} />
          <span>Secure skill verification</span>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div>
            <span className="breadcrumb">SkillProof / Workspace</span>
            <h3>
              {page === "dashboard" && "Dashboard"}
              {page === "assessment" && "Skill Assessment"}
              {page === "results" && "Assessment Results"}
              {page === "verification" && "Credential Verification"}
            </h3>
          </div>

          <div className="profile">
            <div className="avatar">SP</div>
            <span>Student Portal</span>
          </div>
        </header>

        {error && <div className="error">{error}</div>}

        {page === "dashboard" && (
          <section className="content">
            <div className="welcome">
              <div>
                <span className="eyebrow">WELCOME TO SKILLPROOF</span>
                <h1>Prove what<br />you know.</h1>
                <p>
                  Demonstrate your technical skills, receive
                  AI-assisted evaluation, and earn verifiable
                  digital credentials.
                </p>
                <button
                  className="primary-btn"
                  onClick={resetAssessment}
                >
                  Start Assessment <ArrowRight size={18} />
                </button>
              </div>
              <div className="welcome-art">
                <div className="orbit orbit-one"></div>
                <div className="orbit orbit-two"></div>
                <div className="shield-large">
                  <ShieldCheck size={86} />
                </div>
              </div>
            </div>

            <div className="section-heading">
              <h2>Platform Overview</h2>
              <span>Core capabilities</span>
            </div>

            <div className="stat-grid">
              <div className="stat-card">
                <div className="stat-icon purple"><BrainCircuit /></div>
                <h3>AI Assessment</h3>
                <p>Evaluate demonstrated technical knowledge.</p>
              </div>

              <div className="stat-card">
                <div className="stat-icon green"><Award /></div>
                <h3>Digital Credentials</h3>
                <p>Generate tamper-evident skill records.</p>
              </div>

              <div className="stat-card">
                <div className="stat-icon blue"><ShieldCheck /></div>
                <h3>Blockchain Verification</h3>
                <p>Verify credential integrity cryptographically.</p>
              </div>
            </div>

            <div className="form-card">
              <h2>Blockchain connection</h2>
              <p className={chain?.connected ? "status-good" : "status-bad"}>
                {chain === null ? "Checking connection..." : chain.connected ? "Connected to Local Ethereum" : "Blockchain unavailable"}
              </p>
              {chain?.connected && <p>Chain ID: {chain.chainId} · Block: {chain.blockNumber}</p>}
            </div>
            <div className="assessment-card">
              <div>
                <span className="eyebrow">AVAILABLE ASSESSMENTS</span>
                <h2>Choose your technical skill</h2>
                <p>Python, Java, JavaScript and SQL. Three difficulty levels with coding, debugging and reasoning tasks.</p>
                <span className="tag">12 assessments · 7 questions each</span>
              </div>
              <button
                className="secondary-btn"
                onClick={resetAssessment}
              >
                Take Assessment <ArrowRight size={17} />
              </button>
            </div>
          </section>
        )}

        {page === "assessment" && (
          <section className="content">
            <div className="section-heading">
              <div>
                <span className="eyebrow">TECHNICAL SKILL EVALUATION</span>
                <h1>{LANGUAGES[language]}</h1>
                <p>Answer all questions to receive your assessment.</p>
              </div>
              <span className="tag">{titleCase(difficulty)} · 100 marks</span>
            </div>

            <div className="form-card">
              <div className="assessment-selectors">
                <div><label htmlFor="language">Programming language</label>
                  <select id="language" value={language} disabled={loading} onChange={e => changeSelection(e.target.value, difficulty)}>
                    {Object.entries(LANGUAGES).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
                  </select>
                </div>
                <div><label htmlFor="difficulty">Difficulty level</label>
                  <select id="difficulty" value={difficulty} disabled={loading} onChange={e => changeSelection(language, e.target.value)}>
                    {LEVELS.map(level => <option key={level} value={level}>{titleCase(level)}</option>)}
                  </select>
                </div>
              </div>
              <p className="assessment-note">Changing the assessment clears your answers. To earn a credential, score at least 60/100 overall and 17.5/35 in practical programming, with no review flag. Your credential level matches the selected difficulty.</p>
              {questionsLoading && <p role="status">Loading assessment...</p>}
              {questionError && <p className="status-bad" role="alert">{questionError} Refresh the page or choose a different assessment to retry.</p>}
              <label htmlFor="holder">Your full name</label>
              <input
                id="holder" maxLength={120} disabled={loading}
                value={holder}
                onChange={(e) => setHolder(e.target.value)}
                placeholder="Enter your name"
              />

              {questions.map((question, index) => (
                <div className="question" key={question.id}>
                  <span className="question-number">
                    QUESTION {index + 1} · {CATEGORIES[question.category]} · {question.points} marks
                  </span>
                  <h3>{question.question}</h3>

                  {question.type === "written" ? (
                    <textarea className={`written-input ${question.category === "practical" ? "code-input" : ""}`} rows={question.category === "practical" ? 9 : 6}
                      aria-label={question.question} maxLength={4000} spellCheck={question.category !== "practical"}
                      placeholder={question.category === "practical" ? "Write your solution here (AI code review; not executed)..." : "Explain your reasoning here..."}
                      value={answers[question.id] ?? ""}
                      disabled={loading}
                      onChange={e => setAnswers(prev => ({ ...prev, [question.id]: e.target.value }))}
                    />
                  ) : (
                  <div className="options">
                    {question.options.map((option) => (
                      <button
                        key={option}
                        disabled={loading}
                        className={`option ${answers[question.id] === option ? "selected" : ""
                          }`}
                        onClick={() =>
                          setAnswers({
                            ...answers,
                            [question.id]: option
                          })
                        }
                      >
                        <span className="option-circle"></span>
                        {option}
                      </button>
                    ))}
                  </div>
                  )}
                </div>
              ))}

              <button
                className="primary-btn submit-btn"
                onClick={submitAssessment}
                disabled={loading || questionsLoading || questions.length !== 7}
              >
                {loading ? (
                  <><Loader2 className="spin" /> Evaluating...</>
                ) : (
                  <>Submit Assessment <ArrowRight size={18} /></>
                )}
              </button>
            </div>
          </section>
        )}

        {page === "results" && (
          <section className="content">
            {!evaluation ? (
              <div className="empty-state">
                <Award size={48} />
                <h2>No assessment results yet</h2>
                <p>Complete an assessment to view your results.</p>
                <button className="primary-btn" onClick={resetAssessment}>
                  Start Assessment
                </button>
              </div>
            ) : (
              <>
                <div className="result-banner">
                  <div>
                    <span className="eyebrow">ASSESSMENT COMPLETED</span>
                    <h1>{evaluation.skill} — {titleCase(evaluation.difficulty)}</h1>
                    <p>{evaluation.summary}</p>
                  </div>
                  <div className="score-circle">
                    <strong>{evaluation.score}%</strong>
                    <span>YOUR SCORE</span>
                  </div>
                </div>

                <div className="stat-grid">
                  <div className="stat-card">
                    <span className="eyebrow">CORRECT ANSWERS</span>
                    <h2>{evaluation.correct}/{evaluation.total}</h2>
                  </div>
                  <div className="stat-card">
                    <span className="eyebrow">PROFICIENCY</span>
                    <h2>{evaluation.proficiency}</h2>
                  </div>
                  <div className="stat-card">
                    <span className="eyebrow">ASSESSMENT STATUS</span>
                    <h2>{evaluation.passed ? "Passed" : "Not passed"}</h2>
                  </div>
                </div>

                <div className="form-card">
                  <h2>Competency breakdown</h2>
                  <p>Assessment: {evaluation.assessmentId} · Version {evaluation.assessmentVersion}</p>
                  <div className="competency-grid">
                    {evaluation.competencies.map(item => (
                      <div key={item.category} className="competency-item">
                        <div className="competency-label"><strong>{item.label}</strong><span>{item.score}/{item.maxScore}</span></div>
                        <progress aria-label={item.label} value={item.score} max={item.maxScore} />
                      </div>
                    ))}
                  </div>
                  <p className={evaluation.practicalPassed ? "status-good" : "status-bad"}>Practical minimum: {evaluation.practicalPassed ? "Met" : "Not met"}</p>
                  {evaluation.requiresReview && <p className="status-bad">Review required. No credential issued.</p>}
                  {!evaluation.passed && !evaluation.requiresReview && <p className="status-bad">Passing requirements not met. No credential issued.</p>}
                </div>
                <div className="form-card">
                  <h2>Evaluation Feedback</h2>
                  {evaluation.aiEvaluation && (
                    <div className="ai-details">
                      <h3>AI-assisted coding and reasoning assessment</h3>
                      <div className="detail-grid">
                        <div><span>Objective questions</span><strong>{evaluation.multipleChoiceScore}/{evaluation.multipleChoiceMax}</strong></div>
                        <div><span>AI-reviewed answers</span><strong>{evaluation.writtenScore}/{evaluation.writtenMax}</strong></div>
                        <div><span>AI grade</span><strong>{evaluation.aiEvaluation.score}/{evaluation.aiEvaluation.maxScore}</strong></div>
                        <div><span>Inference time</span><strong>{evaluation.aiEvaluation.evaluationTimeMs} ms</strong></div>
                      </div>
                      <p>Model: <code>{evaluation.aiEvaluation.model}</code></p>
                      <p className="assessment-note">Submitted code is reviewed by the AI, not executed. The score is not proof of runtime correctness.</p>
                      {evaluation.writtenResults.map(item => (
                        <div className="rubric-result" key={item.questionId}>
                          <h4>{CATEGORIES[item.category]} — {item.score}/{item.maxScore}</h4>
                          <p>{item.question}</p>
                          <pre className="submitted-answer">{item.answer}</pre>
                          {item.aiEvaluation.criteria.map((criterion, i) => (
                            <div className="rubric-row" key={i}><span>{criterion.criterion}</span><strong>{criterion.score}/{criterion.maxScore}</strong></div>
                          ))}
                          <p>{item.aiEvaluation.feedback}</p>
                          {item.aiEvaluation.flagged && <p className="status-bad">Flagged for review</p>}
                        </div>
                      ))}
                    </div>
                  )}

                  <h3>Question Breakdown</h3>
                  {evaluation.results.map((result, index) => (
                    <div className="answer-result" key={result.questionId}>
                      {result.isCorrect
                        ? <CheckCircle2 color="#16a34a" />
                        : <XCircle color="#dc2626" />}
                      <div>
                        <strong>Question {index + 1} — {result.score}/{result.maxScore} marks</strong>
                        <p>{result.question}</p>
                        <p>
                          Your answer: {result.selectedAnswer || "Not answered"}
                          {" · "}Correct answer: {result.correctAnswer}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                
                {credential && (
                  <div className="credential-card">
                    <div className="credential-header">
                      <Award size={35} />
                      <span>SKILLPROOF VERIFIED CREDENTIAL RECORD</span>
                    </div>

                    <h2>{credential.skill}</h2>
                    <p>Issued to: {credential.holder}</p>
                    <h3>{credential.proficiency} Level</h3>
                    {credential.version === 3 && credential.signedCredential && (
                      <div className="signed-credential-panel">
                        <h3>Digitally signed credential</h3>
                        <p>W3C VC 2.0-aligned payload · Ed25519 · Compact JWS</p>
                        <p className="assessment-note">Download your signed record and share it with a verifier. It contains your name and assessment results; it is signed, not encrypted.</p>
                        <button className="primary-btn" onClick={downloadCredential} disabled={loading}>
                          <Download size={18} /> Download Signed Credential
                        </button>
                      </div>
                    )}

                    <div className="hash-box">
                      <span>SHA-256 CREDENTIAL HASH</span>
                      <code>{credential.hash}</code>

                      <button onClick={() => copyHash(credential.hash)}>
                        <Copy size={15} /> Copy Hash
                      </button>
                    </div>

                    <div className="hash-box">
                      <span>CREDENTIAL ID</span>
                      <code>{credential.id}</code>

                      <button onClick={() => copyHash(credential.id)}>
                        <Copy size={15} /> Copy Credential ID
                      </button>
                    </div>

                    {credential.blockchain && (
                      <div className="ai-details">
                        <h3>Blockchain transaction</h3>
                        <div className="detail-grid">
                          {[["Network", credential.blockchain.network], ["Chain ID", credential.blockchain.chainId], ["Block", credential.blockchain.blockNumber], ["Gas used", credential.blockchain.gasUsed], ["Confirmation", `${credential.blockchain.confirmationTimeMs} ms`], ["Fee (wei)", credential.blockchain.transactionFeeWei]].map(([label, value]) => (
                            <div key={label}><span>{label}</span><strong>{value}</strong></div>
                          ))}
                        </div>
                        {[["Transaction hash", credential.blockchain.transactionHash], ["Contract address", credential.blockchain.contractAddress], ["Issuer address", credential.blockchain.issuerAddress]].map(([label, value]) => (
                          <div className="hash-box" key={label}><span>{label}</span><code>{value}</code><button onClick={() => copyHash(value)}><Copy size={15}/> Copy</button></div>
                        ))}
                      </div>
                    )}
                    <p className="disclaimer">
                      Cryptographic credential record issued by SkillProof.
                      {credential.blockchain ? " Anchored on the local Ethereum development network." : " No blockchain anchor available."}
                    </p>
                  </div>
                )}

                {credential && (
                  <button
                    className="primary-btn"
                    onClick={() => {
                      setVerifyId(credential.id);
                      setVerification(null);
                      setError("");
                      setPage("verification");
                    }}
                  >
                    Verify Credential <ArrowRight size={18} />
                  </button>
                )}
              </>
            )}
          </section>
        )}



            {page === "verification" && (
              <section className="content">
                <div className="verify-intro">
                  <div className="verify-icon"><ShieldCheck size={48} /></div>
                  <span className="eyebrow">PUBLIC VERIFICATION PORTAL</span>
                  <h1>Verify a credential.</h1>
                  <p>
                    Verify a SkillProof-issued credential by ID or by uploading its signed JSON file.
                    Portable verification checks the issuer signature and Ethereum anchor without a local credential record.
                  </p>
                </div>

                <div className="verify-card">
                  <label>Credential ID</label>
                  <input
                    value={verifyId}
                    onChange={(e) => setVerifyId(e.target.value)}
                    placeholder="Enter credential UUID"
                    disabled={loading}
                  />
                  <button
                    className="primary-btn"
                    onClick={verifyCredential}
                    disabled={loading}
                  >
                    {loading ? "Checking..." : "Verify Credential"}
                    <Search size={18} />
                  </button>
                </div>

                <div className="verify-card portable-verify-card">
                  <h3>Verify a signed credential file</h3>
                  <p className="assessment-note">Select a SkillProof JSON export. Verification uses the configured trusted issuer key and current local Ethereum registry.</p>
                  <label htmlFor="credential-file">Signed credential (.json)</label>
                  <input id="credential-file" type="file" accept=".json,application/json" disabled={loading}
                    onChange={event => { setCredentialFile(event.target.files?.[0] ?? null); setVerification(null); setError(""); }} />
                  <button className="primary-btn" onClick={verifyCredentialFile} disabled={loading || !credentialFile}>
                    <Upload size={18} /> {loading ? "Checking..." : "Verify Uploaded Credential"}
                  </button>
                </div>

                {verification && (
                  <div className="form-card verification-result">
                    {verification.valid ? (
                      <CheckCircle2 size={40} color="#16a34a" />
                    ) : (
                      <XCircle size={40} color="#dc2626" />
                    )}
                    <h2>
                      {verification.valid ? "Credential Authentic" : "Verification Failed"}
                    </h2>
                    <p>{verification.message}</p>
                    <p className="assessment-note">Verification method: {verificationMode === "file" ? "Uploaded signed credential" : "Credential ID"}</p>
                    <div className="detail-grid">
                      {[
                        ["Issuer signature", verification.signatureValid, verificationMode === "id" && verification.signatureValid === undefined ? "Not available (legacy or unknown)" : "Not checked"],
                        ["Local integrity", verification.localIntegrityValid, verificationMode === "file" ? "Not required" : "Not checked"],
                        ["Blockchain verification", verification.blockchainValid, "Not checked"]
                      ].map(([label, value, unavailable]) => (
                        <div key={label}><span>{label}</span><strong className={value === true ? "status-good" : value === false ? "status-bad" : ""}>{value === true ? "Passed" : value === false ? "Failed" : unavailable}</strong></div>
                      ))}
                    </div>
                    {verification.blockchain && (
                      <div className="hash-box">
                        <span>ON-CHAIN HASH</span><code>{verification.blockchain.onChainHash || "Not available"}</code>
                        <p>Verification time: {verification.blockchain.verificationTimeMs ?? "N/A"} ms</p>
                        <p>Chain ID: {verification.blockchain.chainId}</p>
                      </div>
                    )}
                    {verification.valid && (
                      <>
                        <p><strong>Holder:</strong> {verification.holder}</p>
                        <p><strong>Skill:</strong> {verification.skill}</p>
                        <p><strong>Level:</strong> {verification.proficiency}</p>
                        {verification.score !== undefined && <p><strong>Score:</strong> {verification.score}%</p>}
                        {verification.issuer && <p className="issuer-label"><strong>Issuer:</strong> {verification.issuer}</p>}
                        {verification.assessmentId && <p><strong>Assessment:</strong> {verification.assessmentId} · v{verification.assessmentVersion}</p>}
                        {Array.isArray(verification.competencies) && <div className="competency-grid">{verification.competencies.map(item => <div className="competency-item" key={item.category}><div className="competency-label"><strong>{item.label}</strong><span>{item.score}/{item.maxScore}</span></div></div>)}</div>}
                        <code className="verify-hash">{verification.hash}</code>
                      </>
                    )}
                  </div>
                )}
              </section>
            )}
          </main>
    </div>
  );
}

export default App;
