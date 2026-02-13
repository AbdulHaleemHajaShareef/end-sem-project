const express = require('express');
const router = express.Router();
const credentialController = require('../controllers/credentialController');

// RFID scan endpoint
router.post('/scan', credentialController.handleScan);

// Issue new credential
router.post('/issue', credentialController.issueCredential);

// Get credential by DID
router.get('/credential/:did', credentialController.getCredential);

// Get all students
router.get('/students', credentialController.getAllStudents);

module.exports = router;
