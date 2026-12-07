# SkillProof

AI-Powered Skill Assessment and Blockchain-Based Verifiable Credentials

## Project Overview

SkillProof is a functional web-based prototype that combines artificial intelligence and blockchain technology to assess programming knowledge, evaluate practical coding skills, issue digitally signed credentials and verify credential authenticity.

Developed for CST8400 - Analysis and Design using Emerging Technologies at Algonquin College.

## Features

- Four languages: Python, Java, JavaScript and SQL
- Beginner, Intermediate and Advanced difficulty levels
- 12 assessment configurations and 84 questions
- Five competency evaluation categories
- AI-assisted practical code review
- Question-specific grading rubrics
- Practical competency requirements
- Prompt injection detection and review flags
- W3C VC 2.0-aligned credential structure
- Ed25519 digital signatures
- SHA-256 cryptographic hashing
- Ethereum blockchain anchoring
- Downloadable signed credentials
- Credential ID and uploaded file verification
- Credential tampering detection

## Technology Stack

Frontend: React, Vite, CSS

Backend: Node.js, Express.js

Artificial Intelligence: Qwen2.5-Coder 1.5B, Ollama

Blockchain: Ethereum, Solidity, Hardhat, Ethers.js

Cryptography: Ed25519, SHA-256, Compact JWS

Storage: Local JSON files

## Installation

Clone the repository:

    git clone -b feature/advanced-assessment-vc https://github.com/tharindya/SkillProof.git
    cd SkillProof

Install dependencies in each directory:

    cd blockchain
    npm ci
    cd ../server
    npm ci
    cd ../client
    npm ci
    cd ..

Install Ollama and download the AI model:

    ollama pull qwen2.5-coder:1.5b

Create the runtime data directory if it does not exist:

    mkdir server/src/data

Initialize the issuer keys from the project root:

    node server/src/scripts/init-issuer.js

Never publish the issuer private key.

## Running the Application

Terminal 1 - Blockchain:

    cd blockchain
    npx hardhat node

Terminal 2 - Smart Contract Deployment:

    cd blockchain
    npx hardhat run scripts/deploy.js --network localhost

Terminal 3 - Backend:

    cd server
    npm run dev

Terminal 4 - Frontend:

    cd client
    npm run dev

Ensure Ollama is running.

Open http://localhost:5173

## Assessment Structure

Technical knowledge: 15 marks
Code interpretation: 15 marks
Debugging: 20 marks
Practical programming: 35 marks
Technical reasoning: 15 marks

Total: 100 marks

Credential eligibility requires a minimum overall score of 60%, a practical programming score of at least 17.5/35 and no review flag.

## Experimental Results

Part 2 included ten experimental tests. Nine passed and one identified an AI prompt injection vulnerability.

Part 3 introduced improved assessment logic and security safeguards.

Successfully tested:

- Multi-language assessment loading
- Beginner Python evaluation
- Advanced Java evaluation
- Prompt injection mitigation for the tested input
- Practical competency enforcement
- Digitally signed credential issuance
- Digital signature verification
- Blockchain verification
- Portable credential verification
- Modified signature rejection

## Limitations

SkillProof is an academic proof of concept.

Submitted code is reviewed by AI rather than executed against automated test cases. AI grading accuracy and prompt injection resistance require further validation.

The credential structure is aligned with W3C Verifiable Credentials 2.0 where feasible. Full standards conformance has not been established.

The issuer uses a local cryptographic identity. Candidate identities and external qualifications are not independently authenticated.

Restarting the Hardhat development blockchain resets its state. Existing blockchain anchors may become unavailable. Preserve issuer keys to maintain signature verification.

## Future Improvements

- Sandboxed code execution and automated test cases
- More extensive assessment banks
- Improved AI evaluation accuracy
- Stronger prompt injection resistance
- Credential revocation
- Persistent blockchain infrastructure
- External issuer trust and identity verification
- Full W3C standards conformance testing

## References

https://www.w3.org/TR/vc-data-model-2.0/

https://www.w3.org/TR/vc-jose-cose/

https://ollama.com/library/qwen2.5-coder

https://hardhat.org/docs

https://docs.ethers.org/v6/

https://genai.owasp.org/llmrisk/llm01-prompt-injection/

## Developer

Tharindya Anjalika
Computer Programming and Analysis
Algonquin College
