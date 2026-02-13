const crypto = require('crypto');
const { ethers } = require('ethers');

/**
 * Generate SHA256 hash of credential data
 */
function hashCredential(credentialData) {
  const dataString = JSON.stringify(credentialData, Object.keys(credentialData).sort());
  return crypto.createHash('sha256').update(dataString).digest('hex');
}

/**
 * Sign credential data using private key
 */
async function signCredential(credentialData, privateKey) {
  const wallet = new ethers.Wallet(privateKey);
  const dataHash = hashCredential(credentialData);
  const messageHash = ethers.hashMessage(dataHash);
  const signature = await wallet.signMessage(dataHash);
  return signature;
}

/**
 * Verify credential signature
 */
function verifySignature(credentialData, signature, expectedAddress) {
  try {
    const dataHash = hashCredential(credentialData);
    const recoveredAddress = ethers.verifyMessage(dataHash, signature);
    return recoveredAddress.toLowerCase() === expectedAddress.toLowerCase();
  } catch (error) {
    return false;
  }
}

/**
 * Extract only requested fields from credential
 */
function selectiveDisclose(credential, requestedFields) {
  const disclosed = {};

  requestedFields.forEach(field => {
    if (credential.credentialData.hasOwnProperty(field)) {
      disclosed[field] = credential.credentialData[field];
    }
  });

  return {
    vcId: credential.vcId,
    did: credential.did,
    disclosedData: disclosed,
    signature: credential.signature,
    issuer: credential.issuer,
    issuedAt: credential.issuedAt
  };
}

/**
 * Generate DID from student info
 */
function generateDID(registerNo) {
  return `did:campus:${registerNo.toLowerCase()}`;
}

/**
 * Generate unique VC ID
 */
function generateVCId() {
  return `vc:campus:${Date.now()}:${crypto.randomBytes(8).toString('hex')}`;
}

module.exports = {
  hashCredential,
  signCredential,
  verifySignature,
  selectiveDisclose,
  generateDID,
  generateVCId
};
