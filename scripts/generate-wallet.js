const { ethers } = require('ethers');
const fs = require('fs');
const path = require('path');

/**
 * Generate a new Ethereum wallet
 */
function generateWallet() {
  const wallet = ethers.Wallet.createRandom();

  return {
    address: wallet.address,
    privateKey: wallet.privateKey,
    mnemonic: wallet.mnemonic.phrase
  };
}

/**
 * Save wallet to file
 */
function saveWallet(walletData, filename) {
  const walletDir = path.join(__dirname, '../wallet');

  if (!fs.existsSync(walletDir)) {
    fs.mkdirSync(walletDir, { recursive: true });
  }

  const filepath = path.join(walletDir, filename);

  fs.writeFileSync(
    filepath,
    JSON.stringify(walletData, null, 2),
    'utf8'
  );

  console.log(`Wallet saved to: ${filepath}`);
  return filepath;
}

/**
 * Load wallet from file
 */
function loadWallet(filename) {
  const filepath = path.join(__dirname, '../wallet', filename);

  if (!fs.existsSync(filepath)) {
    throw new Error(`Wallet file not found: ${filepath}`);
  }

  const data = fs.readFileSync(filepath, 'utf8');
  return JSON.parse(data);
}

// CLI usage
if (require.main === module) {
  console.log('Generating new issuer wallet...\n');

  const wallet = generateWallet();

  console.log('Wallet generated successfully!');
  console.log('=================================');
  console.log('Address:', wallet.address);
  console.log('Private Key:', wallet.privateKey);
  console.log('\nMnemonic (seed phrase):');
  console.log(wallet.mnemonic);
  console.log('=================================');
  console.log('\n⚠️  IMPORTANT: Store these credentials securely!');
  console.log('Never share your private key or mnemonic phrase.\n');

  // Save to file
  const walletData = {
    role: 'issuer',
    address: wallet.address,
    privateKey: wallet.privateKey,
    mnemonic: wallet.mnemonic,
    createdAt: new Date().toISOString()
  };

  saveWallet(walletData, 'issuer-wallet.json');

  console.log('\nAdd these to your backend .env file:');
  console.log(`ISSUER_PRIVATE_KEY=${wallet.privateKey}`);
  console.log(`ISSUER_ADDRESS=${wallet.address}`);
}

module.exports = {
  generateWallet,
  saveWallet,
  loadWallet
};
