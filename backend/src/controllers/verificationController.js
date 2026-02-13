const Credential = require('../models/Credential');
const { selectiveDisclose, verifySignature, hashCredential } = require('../utils/crypto');
const { verifyVCOnBlockchain } = require('../utils/blockchain');

/**
 * Verify credential with selective disclosure
 */
exports.verifyCredential = async (req, res) => {
  try {
    const { vcId, requestedFields } = req.body;

    if (!vcId || !requestedFields || !Array.isArray(requestedFields)) {
      return res.status(400).json({
        error: 'vcId and requestedFields (array) are required'
      });
    }

    // Find credential
    const credential = await Credential.findOne({ vcId });

    if (!credential) {
      return res.json({
        success: false,
        verified: false,
        message: 'Credential not found'
      });
    }

    // Check if revoked
    if (credential.isRevoked) {
      return res.json({
        success: true,
        verified: false,
        message: 'Credential has been revoked'
      });
    }

    // Check expiration
    if (credential.expiresAt && new Date() > credential.expiresAt) {
      return res.json({
        success: true,
        verified: false,
        message: 'Credential has expired'
      });
    }

    // Verify signature
    const issuerAddress = process.env.ISSUER_ADDRESS;
    const signatureValid = verifySignature(
      credential.credentialData,
      credential.signature,
      issuerAddress
    );

    if (!signatureValid) {
      return res.json({
        success: true,
        verified: false,
        message: 'Invalid signature'
      });
    }

    // Verify on blockchain
    const vcHash = hashCredential(credential.credentialData);
    const blockchainVerification = await verifyVCOnBlockchain(vcId, vcHash);

    if (!blockchainVerification.success || !blockchainVerification.isValid) {
      return res.json({
        success: true,
        verified: false,
        message: 'Blockchain verification failed',
        blockchainError: blockchainVerification.error
      });
    }

    // Perform selective disclosure
    const disclosedData = selectiveDisclose(credential, requestedFields);

    res.json({
      success: true,
      verified: true,
      message: 'Credential verified successfully',
      data: disclosedData
    });
  } catch (error) {
    console.error('Verification error:', error);
    res.status(500).json({ error: 'Verification failed' });
  }
};

/**
 * Get verification status
 */
exports.getVerificationStatus = async (req, res) => {
  try {
    const { vcId } = req.params;

    const credential = await Credential.findOne({ vcId });

    if (!credential) {
      return res.status(404).json({ error: 'Credential not found' });
    }

    res.json({
      success: true,
      data: {
        vcId: credential.vcId,
        did: credential.did,
        isRevoked: credential.isRevoked,
        issuedAt: credential.issuedAt,
        expiresAt: credential.expiresAt,
        blockchainHash: credential.blockchainHash
      }
    });
  } catch (error) {
    console.error('Get status error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};
