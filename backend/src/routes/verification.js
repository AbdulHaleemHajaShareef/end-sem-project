const express = require('express');
const router = express.Router();
const verificationController = require('../controllers/verificationController');

// Verify credential with selective disclosure
router.post('/verify', verificationController.verifyCredential);

// Get verification status
router.get('/status/:vcId', verificationController.getVerificationStatus);

module.exports = router;
