# SkillProof

AI-powered skills assessment and blockchain-backed credential verification.

A CST8400 — Analysis and Design using Emerging Technologies prototype. SkillProof assesses Python fundamentals, grades a written response using a locally hosted language model, and issues a blockchain-anchored digital credential for passing assessments.

> Academic proof of concept. A blockchain anchor verifies integrity; it does not prove that the AI grade is correct or that the holder's identity has been independently verified.

## Features

- React dashboard, assessment, results and credential verification pages.
- Five multiple-choice questions and one AI-graded written question.
- Local Ollama inference using `qwen2.5-coder:1.5b`.
- SHA-256 credential integrity hash, UUID and Solidity registry anchoring.
- Verification of local integrity and on-chain anchor using a credential ID.
- Blockchain connectivity and transaction metrics.

## Architecture

```mermaid
flowchart TD
    A[React / Vite client] <-->|HTTP JSON| B[Express API]
    B <-->|Written answer and grade| C[Ollama / Qwen2.5-Coder 1.5B]
    B <-->|Credential records| D[Local JSON storage]
    B <-->|ethers / Ethereum RPC| E[Hardhat local Ethereum]
    E --> F[CredentialRegistry Solidity contract]
```

## Project structure

```text
SkillProof/
├── client/                 React + Vite frontend
├── server/                 Express backend
│   └── src/
│       ├── server.js
│       └── data/           Runtime credential and deployment files
├── blockchain/
│   ├── contracts/          Solidity source
│   ├── scripts/deploy.js   Registry deployment
│   └── hardhat.config.js
├── docs/                   Technical report and sanitized evidence (optional)
└── README.md
```

## Prerequisites

- Node.js and npm (compatible with the committed lockfiles and Hardhat/Vite versions)
- Ollama installed locally
- Git
- Windows PowerShell (commands below); equivalent terminals may be used on other platforms

Download the model before running the app:

```powershell
ollama pull qwen2.5-coder:1.5b
ollama list
```

Ensure Ollama is running. If the local service is not already active, run `ollama serve` in an additional terminal; avoid starting a second service if its port is occupied by the existing service.

## Installation

Clone the repository and open its root in VS Code or PowerShell:

```powershell
git clone [INSERT_REPOSITORY_URL]
cd SkillProof
npm --prefix client ci
npm --prefix server ci
npm --prefix blockchain ci
```

The above assumes all three `package-lock.json` files are committed. Otherwise use `npm install` in the affected package. Before publishing, verify the source's required runtime data files and environment variables. Supply sanitized defaults/templates or documented initialization steps rather than committing experimental records or private configuration.

[INSERT: exact required `.env.example` settings and empty credential-store initialization format, verified against backend source; remove this note after checking. Deployment creates `server/src/data/blockchain.json`.]

## Run locally

Open separate terminals from the project root. Keep the red, green and yellow terminals running.

**Red — Ethereum node**

```powershell
cd blockchain
npx hardhat node
```

**Separate PowerShell — deploy contract once per new chain**

```powershell
cd blockchain
npx hardhat run scripts/deploy.js --network localhost
```

The deployment generates the backend's blockchain configuration. The observed clean-chain address was `0x5FbDB2315678afecb367f032d93F642f64180aa3`, chain ID `31337`. The deployment output is authoritative for a new run.

**Green — API**

```powershell
cd server
npm run dev
```

API: `http://localhost:5000`. The development script watches only JS/MJS/CJS files under `src`, avoiding restarts on credential JSON writes. `npm start` runs without Nodemon.

**Yellow — web client**

```powershell
cd client
npm run dev
```

Open `http://localhost:5173`. In a separate terminal, verify network connectivity:

```powershell
Invoke-RestMethod http://localhost:5000/api/blockchain/status
```

**Important:** stopping and restarting the local Hardhat node resets the chain. Redeploy the registry and issue new demo credentials. Old local records are not automatically re-anchored. Preserve experimental evidence separately and never claim those records still verify against a fresh chain.

## API endpoints

| Method | Route | Description |
| --- | --- | --- |
| GET | `/api/assessment/questions` | Load assessment questions |
| POST | `/api/assessment/submit` | Submit `holder` and `answers`; returns evaluation and credential when issued |
| GET | `/api/verify/:id` | Verify a credential ID |
| GET | `/api/blockchain/status` | Network and contract status |

## Testing and known limitations

Ten controlled experimental tests were performed: nine passed and one failed. T09 demonstrated prompt injection: an incorrect written answer received full AI credit, producing an inaccurate passing credential. This is an unresolved issue. Five identical clean retest submissions scored 90% (8/10 AI grade) with inference times of 1,205–1,270 ms. The local blockchain outage test blocked issuance and did not save an unanchored candidate record, but the assessment result was not displayed. The final recovery checks were reported successful after the development watcher fix.

Further work: stronger AI grading safeguards and evaluation, durable blockchain deployment, secure issuer key management, authenticated users, transactional persistence, and independent assessment/issuance states.

## Screenshots and documentation

[INSERT: relative paths to sanitized dashboard, assessment result, credential and verification screenshots.]

[INSERT: link to technical report and test evidence, if included in the repository.]

## Author

[INSERT: student name / course section if appropriate for repository visibility.]
