const { ethers } = require('ethers');
const fs = require('fs');
const path = require('path');

let provider;
let contract;

/**
 * Initialize blockchain connection
 */
async function initBlockchain(rpcUrl, contractAddress) {
  try {
    provider = new ethers.JsonRpcProvider(rpcUrl);

    // Load contract ABI
    const contractPath = path.join(__dirname, '../contracts/VCRegistry.json');

    if (!fs.existsSync(contractPath)) {
      console.warn('Contract ABI not found. Blockchain verification will be disabled.');
      return false;
    }

    const contractData = JSON.parse(fs.readFileSync(contractPath, 'utf8'));
    contract = new ethers.Contract(contractAddress, contractData.abi, provider);

    console.log('Blockchain connection initialized');
    return true;
  } catch (error) {
    console.error('Failed to initialize blockchain:', error.message);
    return false;
  }
}

/**
 * Register VC hash on blockchain
 */
async function registerVCOnBlockchain(vcId, vcHash, privateKey) {
  try {
    if (!contract) {
      throw new Error('Blockchain not initialized');
    }

    const wallet = new ethers.Wallet(privateKey, provider);
    const contractWithSigner = contract.connect(wallet);

    // Convert hash to bytes32
    const hashBytes = '0x' + vcHash;

    const tx = await contractWithSigner.registerVC(vcId, hashBytes);
    const receipt = await tx.wait();

    return {
      success: true,
      transactionHash: receipt.hash,
      blockNumber: receipt.blockNumber
    };
  } catch (error) {
    console.error('Blockchain registration error:', error.message);
    return {
      success: false,
      error: error.message
    };
  }
}

/**
 * Verify VC hash on blockchain
 */
async function verifyVCOnBlockchain(vcId, vcHash) {
  try {
    if (!contract) {
      throw new Error('Blockchain not initialized');
    }

    const hashBytes = '0x' + vcHash;
    const isValid = await contract.verifyVC(vcId, hashBytes);

    return {
      success: true,
      isValid: isValid
    };
  } catch (error) {
    console.error('Blockchain verification error:', error.message);
    return {
      success: false,
      error: error.message
    };
  }
}

/**
 * Get VC record from blockchain
 */
async function getVCRecord(vcId) {
  try {
    if (!contract) {
      throw new Error('Blockchain not initialized');
    }

    const record = await contract.getVCRecord(vcId);

    return {
      success: true,
      record: {
        vcHash: record[0],
        issuer: record[1],
        timestamp: Number(record[2]),
        isRevoked: record[3]
      }
    };
  } catch (error) {
    console.error('Blockchain query error:', error.message);
    return {
      success: false,
      error: error.message
    };
  }
}

module.exports = {
  initBlockchain,
  registerVCOnBlockchain,
  verifyVCOnBlockchain,
  getVCRecord
};
