
import { ethers } from "ethers";
import fs from "node:fs";
import path from "node:path";

async function main() {

    const provider = new ethers.JsonRpcProvider(
        "http://127.0.0.1:8545"
    );

    const signer = await provider.getSigner(0);

    const artifactPath = path.resolve(
        "artifacts/contracts/CredentialRegistry.sol/CredentialRegistry.json"
    );

    const artifact = JSON.parse(
        fs.readFileSync(artifactPath, "utf8")
    );

    const factory = new ethers.ContractFactory(
        artifact.abi,
        artifact.bytecode,
        signer
    );

    console.log("Deploying SkillProof Credential Registry...");

    const contract = await factory.deploy();

    await contract.waitForDeployment();

    const address = await contract.getAddress();
    const transaction = contract.deploymentTransaction();
    const receipt = await transaction.wait();

    const network = await provider.getNetwork();

    const deployment = {
        address,
        abi: artifact.abi,
        chainId: network.chainId.toString(),
        issuer: await signer.getAddress(),
        transactionHash: transaction.hash
    };

    const outputPath = path.resolve(
        "../server/src/data/blockchain.json"
    );

    fs.writeFileSync(
        outputPath,
        JSON.stringify(deployment, null, 2)
    );

    console.log("\nDeployment successful!");
    console.log("Contract address:", address);
    console.log("Issuer:", deployment.issuer);
    console.log("Chain ID:", deployment.chainId);
    console.log("Transaction hash:", transaction.hash);
    console.log("Gas used:", receipt.gasUsed.toString());
    console.log("Configuration saved:", outputPath);
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
