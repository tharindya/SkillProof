
 // SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

contract CredentialRegistry {

    address public immutable issuer;

    struct Credential {
        bytes32 credentialHash;
        uint256 timestamp;
        bool exists;
    }

    mapping(string => Credential) private credentials;

    event CredentialIssued(
        string credentialId,
        bytes32 credentialHash,
        uint256 timestamp,
        address indexed issuer
    );

    constructor() {
        issuer = msg.sender;
    }

    modifier onlyIssuer() {
        require(msg.sender == issuer, "Unauthorized issuer");
        _;
    }

    function issueCredential(
        string calldata credentialId,
        bytes32 credentialHash
    ) external onlyIssuer {

        require(
            bytes(credentialId).length > 0,
            "Credential ID required"
        );

        require(
            credentialHash != bytes32(0),
            "Invalid credential hash"
        );

        require(
            !credentials[credentialId].exists,
            "Credential already exists"
        );

        credentials[credentialId] = Credential(
            credentialHash,
            block.timestamp,
            true
        );

        emit CredentialIssued(
            credentialId,
            credentialHash,
            block.timestamp,
            msg.sender
        );
    }

    function verifyCredential(
        string calldata credentialId,
        bytes32 credentialHash
    ) external view returns (bool) {

        Credential memory credential = credentials[credentialId];

        return credential.exists &&
               credential.credentialHash == credentialHash;
    }

    function getCredential(
        string calldata credentialId
    ) external view returns (
        bytes32 credentialHash,
        uint256 timestamp,
        bool exists
    ) {

        Credential memory credential = credentials[credentialId];

        return (
            credential.credentialHash,
            credential.timestamp,
            credential.exists
        );
    }
}
