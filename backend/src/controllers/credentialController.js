const DIDMapping = require('../models/DIDMapping');
const Credential = require('../models/Credential');
const { generateDID, generateVCId, signCredential, hashCredential } = require('../utils/crypto');
const { registerVCOnBlockchain } = require('../utils/blockchain');

/**
 * Handle RFID scan
 */
exports.handleScan = async (req, res) => {
  try {
    const { uid } = req.body;

    if (!uid) {
      return res.status(400).json({ error: 'UID is required' });
    }

    // Find DID mapping
    const mapping = await DIDMapping.findOne({ uid });

    if (!mapping) {
      return res.status(404).json({
        success: false,
        message: 'No student found for this RFID card',
        uid
      });
    }

    // Find credential
    const credential = await Credential.findOne({ did: mapping.did, isRevoked: false });

    if (!credential) {
      return res.status(404).json({
        success: false,
        message: 'No valid credential found',
        did: mapping.did
      });
    }

    res.json({
      success: true,
      message: 'Student identified',
      data: {
        did: mapping.did,
        vcId: credential.vcId,
        studentInfo: mapping.studentInfo
      }
    });
  } catch (error) {
    console.error('Scan error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

/**
 * Issue new credential
 */
exports.issueCredential = async (req, res) => {
  try {
    const { uid, credentialData } = req.body;

    if (!uid || !credentialData) {
      return res.status(400).json({ error: 'UID and credential data are required' });
    }

    // Generate DID if not exists
    let mapping = await DIDMapping.findOne({ uid });

    if (!mapping) {
      const did = generateDID(credentialData.registerNo);
      mapping = new DIDMapping({
        uid,
        did,
        studentInfo: {
          name: credentialData.name,
          registerNo: credentialData.registerNo,
          department: credentialData.department
        }
      });
      await mapping.save();
    }

    // Generate VC
    const vcId = generateVCId();

    // Sign credential
    const signature = await signCredential(credentialData, process.env.ISSUER_PRIVATE_KEY);

    // Create credential
    const credential = new Credential({
      vcId,
      did: mapping.did,
      credentialData,
      signature,
      issuer: process.env.ISSUER_ADDRESS || 'did:campus:issuer',
      expiresAt: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000) // 1 year
    });

    // Register on blockchain
    const vcHash = hashCredential(credentialData);
    const blockchainResult = await registerVCOnBlockchain(
      vcId,
      vcHash,
      process.env.ISSUER_PRIVATE_KEY
    );

    if (blockchainResult.success) {
      credential.blockchainHash = blockchainResult.transactionHash;
    }

    await credential.save();

    res.json({
      success: true,
      message: 'Credential issued successfully',
      data: {
        vcId: credential.vcId,
        did: credential.did,
        blockchainHash: credential.blockchainHash
      }
    });
  } catch (error) {
    console.error('Issue credential error:', error);
    res.status(500).json({ error: 'Failed to issue credential' });
  }
};

/**
 * Get credential by DID
 */
exports.getCredential = async (req, res) => {
  try {
    const { did } = req.params;

    const credential = await Credential.findOne({ did, isRevoked: false });

    if (!credential) {
      return res.status(404).json({ error: 'Credential not found' });
    }

    res.json({
      success: true,
      data: credential
    });
  } catch (error) {
    console.error('Get credential error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

/**
 * Get all students
 */
exports.getAllStudents = async (req, res) => {
  try {
    const mappings = await DIDMapping.find();
    res.json({
      success: true,
      data: mappings
    });
  } catch (error) {
    console.error('Get students error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};
