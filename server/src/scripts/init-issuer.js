import { initializeIssuer } from '../services/signature.js';
try {
  const result = await initializeIssuer();
  console.log(result.created ? 'New Ed25519 issuer key pair generated.' : 'Existing issuer key pair retained.');
  console.log('Public key ID:',result.kid);
  console.log('Private key remains in server/src/data/issuer-private.pem. Never publish it.');
} catch(error) { console.error(error.message); process.exitCode=1; }
