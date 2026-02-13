const mongoose = require('mongoose');

const CredentialSchema = new mongoose.Schema({
  vcId: {
    type: String,
    required: true,
    unique: true,
    index: true
  },
  did: {
    type: String,
    required: true,
    index: true
  },
  credentialData: {
    name: String,
    registerNo: String,
    department: String,
    isStudent: Boolean,
    age: Number,
    email: String,
    semester: Number,
    cgpa: Number
  },
  signature: {
    type: String,
    required: true
  },
  issuer: {
    type: String,
    required: true
  },
  issuedAt: {
    type: Date,
    default: Date.now
  },
  expiresAt: {
    type: Date
  },
  blockchainHash: {
    type: String
  },
  isRevoked: {
    type: Boolean,
    default: false
  }
});

module.exports = mongoose.model('Credential', CredentialSchema);
