// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/**
 * @title VCRegistry
 * @dev Stores hashes of Verifiable Credentials on blockchain for verification
 */
contract VCRegistry {

    struct VCRecord {
        bytes32 vcHash;
        address issuer;
        uint256 timestamp;
        bool isRevoked;
    }

    // Mapping from VC ID to VC Record
    mapping(string => VCRecord) public vcRecords;

    // Mapping to track authorized issuers
    mapping(address => bool) public authorizedIssuers;

    address public admin;

    event VCRegistered(string indexed vcId, bytes32 vcHash, address issuer, uint256 timestamp);
    event VCRevoked(string indexed vcId, uint256 timestamp);
    event IssuerAuthorized(address indexed issuer);
    event IssuerRevoked(address indexed issuer);

    modifier onlyAdmin() {
        require(msg.sender == admin, "Only admin can perform this action");
        _;
    }

    modifier onlyAuthorizedIssuer() {
        require(authorizedIssuers[msg.sender], "Not an authorized issuer");
        _;
    }

    constructor() {
        admin = msg.sender;
        authorizedIssuers[msg.sender] = true;
    }

    /**
     * @dev Register a new VC hash on the blockchain
     * @param vcId Unique identifier for the VC
     * @param vcHash SHA256 hash of the VC data
     */
    function registerVC(string memory vcId, bytes32 vcHash) public onlyAuthorizedIssuer {
        require(vcRecords[vcId].timestamp == 0, "VC already registered");

        vcRecords[vcId] = VCRecord({
            vcHash: vcHash,
            issuer: msg.sender,
            timestamp: block.timestamp,
            isRevoked: false
        });

        emit VCRegistered(vcId, vcHash, msg.sender, block.timestamp);
    }

    /**
     * @dev Verify if a VC hash matches the registered hash
     * @param vcId Unique identifier for the VC
     * @param vcHash Hash to verify
     * @return bool True if hash matches and VC is not revoked
     */
    function verifyVC(string memory vcId, bytes32 vcHash) public view returns (bool) {
        VCRecord memory record = vcRecords[vcId];

        if (record.timestamp == 0) {
            return false; // VC not registered
        }

        if (record.isRevoked) {
            return false; // VC has been revoked
        }

        return record.vcHash == vcHash;
    }

    /**
     * @dev Revoke a VC
     * @param vcId Unique identifier for the VC
     */
    function revokeVC(string memory vcId) public onlyAuthorizedIssuer {
        require(vcRecords[vcId].timestamp != 0, "VC not found");
        require(vcRecords[vcId].issuer == msg.sender || msg.sender == admin, "Not authorized to revoke this VC");

        vcRecords[vcId].isRevoked = true;
        emit VCRevoked(vcId, block.timestamp);
    }

    /**
     * @dev Authorize a new issuer
     * @param issuer Address of the issuer to authorize
     */
    function authorizeIssuer(address issuer) public onlyAdmin {
        authorizedIssuers[issuer] = true;
        emit IssuerAuthorized(issuer);
    }

    /**
     * @dev Revoke an issuer's authorization
     * @param issuer Address of the issuer to revoke
     */
    function revokeIssuer(address issuer) public onlyAdmin {
        authorizedIssuers[issuer] = false;
        emit IssuerRevoked(issuer);
    }

    /**
     * @dev Get VC record details
     * @param vcId Unique identifier for the VC
     */
    function getVCRecord(string memory vcId) public view returns (
        bytes32 vcHash,
        address issuer,
        uint256 timestamp,
        bool isRevoked
    ) {
        VCRecord memory record = vcRecords[vcId];
        return (record.vcHash, record.issuer, record.timestamp, record.isRevoked);
    }
}
