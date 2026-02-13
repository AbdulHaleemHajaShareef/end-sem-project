const mongoose = require('mongoose');

const DIDMappingSchema = new mongoose.Schema({
  uid: {
    type: String,
    required: true,
    unique: true,
    index: true
  },
  did: {
    type: String,
    required: true,
    unique: true
  },
  studentInfo: {
    name: String,
    registerNo: String,
    department: String
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('DIDMapping', DIDMappingSchema);
