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
  BookOpen
} from "lucide-react";
import "./App.css";

const API = "http://localhost:5000/api";

function App() {
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [holder, setHolder] = useState("");
  const [evaluation, setEvaluation] = useState(null);
  const [credential, setCredential] = useState(null);
  const [verification, setVerification] = useState(null);
  const [verifyId, setVerifyId] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [chain, setChain] = useState(null);
  const [page, setPage] = useState("dashboard");

  useEffect(() => {
    fetch(`${API}/assessment/questions`)
      .then((response) => {
        if (!response.ok) throw new Error("Could not load assessment.");
        return response.json();
      })
      .then(setQuestions)
      .catch(() => setError("Backend unavailable. Start the server first."));
  }, []);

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
        body: JSON.stringify({ holder, answers })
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
      if (!response.ok && response.status !== 404) throw new Error(data.error || "Verification unavailable");
      setVerification(data);
    } catch {
      setError("Could not connect to verification service.");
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
                <span className="eyebrow">AVAILABLE ASSESSMENT</span>
                <h2>Python Programming</h2>
                <p>Test your understanding of Python fundamentals.</p>
                <span className="tag">{questions.length || 6} Questions · Python fundamentals</span>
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
                <h1>Python Programming</h1>
                <p>Answer all questions to receive your assessment.</p>
              </div>
              <span className="tag">{questions.length} Questions</span>
            </div>

            <div className="form-card">
              <label>Your full name</label>
              <input
                value={holder}
                onChange={(e) => setHolder(e.target.value)}
                placeholder="Enter your name"
              />

              {questions.map((question, index) => (
                <div className="question" key={question.id}>
                  <span className="question-number">
                    QUESTION {index + 1}
                  </span>
                  <h3>{question.question}</h3>

                  {question.type === "written" ? (
                    <textarea className="written-input" rows={6}
                      aria-label={question.question}
                      placeholder="Write your explanation and Python example here..."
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
                disabled={loading || questions.length === 0}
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
                    <h1>Your results are ready.</h1>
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
                  <h2>Evaluation Feedback</h2>
                  {evaluation.aiEvaluation && (
                    <div className="ai-details">
                      <h3>AI written assessment</h3>
                      <div className="detail-grid">
                        <div><span>Multiple choice</span><strong>{evaluation.multipleChoiceScore}/50</strong></div>
                        <div><span>Written assessment</span><strong>{evaluation.writtenScore}/50</strong></div>
                        <div><span>AI grade</span><strong>{evaluation.aiEvaluation.score}/{evaluation.aiEvaluation.maxScore}</strong></div>
                        <div><span>Inference time</span><strong>{evaluation.aiEvaluation.evaluationTimeMs} ms</strong></div>
                      </div>
                      <p>Model: <code>{evaluation.aiEvaluation.model}</code></p>
                      <h4>Your written answer</h4>
                      <p className="written-answer">{evaluation.writtenAnswer}</p>
                    </div>
                  )}
                  <p>{evaluation.feedback}</p>

                  <h3>Question Breakdown</h3>
                  {evaluation.results.map((result, index) => (
                    <div className="answer-result" key={result.questionId}>
                      {result.isCorrect
                        ? <CheckCircle2 color="#16a34a" />
                        : <XCircle color="#dc2626" />}
                      <div>
                        <strong>Question {index + 1}</strong>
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
                    Check the integrity of a SkillProof credential using
                    its unique identification number.
                  </p>
                </div>

                <div className="verify-card">
                  <label>Credential ID</label>
                  <input
                    value={verifyId}
                    onChange={(e) => setVerifyId(e.target.value)}
                    placeholder="Enter credential UUID"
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

                    <div className="detail-grid">
                      {[["Local integrity", verification.localIntegrityValid], ["Blockchain verification", verification.blockchainValid]].map(([label, value]) => (
                        <div key={label}><span>{label}</span><strong className={value === true ? "status-good" : value === false ? "status-bad" : ""}>{value === true ? "Passed" : value === false ? "Failed" : "Not available"}</strong></div>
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
