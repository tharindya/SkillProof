
import { ethers } from "ethers";
import fs from "node:fs/promises";

const RPC_URL = "http://127.0.0.1:8545";

const configFile = new URL(
  "../data/blockchain.json",
  import.meta.url
);

async function connectBlockchain() {
  const config = JSON.parse(
    await fs.readFile(configFile, "utf8")
  );

  const provider = new ethers.JsonRpcProvider(RPC_URL);

  const network = await provider.getNetwork();

  if (network.chainId.toString() !== config.chainId) {
    throw new Error("Incorrect blockchain network.");
  }

  const code = await provider.getCode(config.address);

  if (code === "0x") {
    throw new Error("Credential registry is not deployed.");
  }

  const contract = new ethers.Contract(
    config.address,
    config.abi,
    provider
  );

  return { provider, contract, config };
}

export async function getBlockchainStatus() {
  const { provider, config } = await connectBlockchain();

  return {
    connected: true,
    network: "Local Ethereum",
    chainId: config.chainId,
    contractAddress: config.address,
    blockNumber: await provider.getBlockNumber()
  };
}

export async function anchorCredential(id, hash) {
  const { provider, contract, config } =
    await connectBlockchain();

  const signer = await provider.getSigner(0);

  const issuerAddress = await contract.issuer();

  if (
    (await signer.getAddress()).toLowerCase() !==
    issuerAddress.toLowerCase()
  ) {
    throw new Error("Unauthorized blockchain issuer.");
  }

  const writableContract = contract.connect(signer);

  const startTime = Date.now();

  const transaction =
    await writableContract.issueCredential(
      id,
      `0x${hash}`
    );

  const receipt = await transaction.wait();

  if (!receipt || receipt.status !== 1) {
    throw new Error("Blockchain transaction failed.");
  }

  return {
    network: "Local Ethereum",
    chainId: config.chainId,
    contractAddress: config.address,
    issuerAddress,
    transactionHash: transaction.hash,
    blockNumber: receipt.blockNumber,
    gasUsed: receipt.gasUsed.toString(),
    transactionFeeWei: receipt.fee.toString(),
    confirmationTimeMs: Date.now() - startTime
  };
}

export async function verifyOnBlockchain(id, hash) {
  const { contract, config } = await connectBlockchain();

  const startTime = Date.now();

  const valid = await contract.verifyCredential(
    id,
    `0x${hash}`
  );

  const record = await contract.getCredential(id);

  return {
    valid,
    exists: record[2],
    onChainHash: record[0],
    timestamp: record[1].toString(),
    contractAddress: config.address,
    chainId: config.chainId,
    verificationTimeMs: Date.now() - startTime
  };
}
