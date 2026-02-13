const mongoose = require('mongoose');
require('dotenv').config({ path: '../backend/.env' });

const DIDMapping = require('../backend/src/models/DIDMapping');
const Credential = require('../backend/src/models/Credential');
const { generateDID, generateVCId, signCredential, hashCredential } = require('../backend/src/utils/crypto');
const { registerVCOnBlockchain } = require('../backend/src/utils/blockchain');

// Sample student data
const sampleStudents = [
  {
    uid: '12345678',
    credentialData: {
      name: 'Abdul Haleem',
      registerNo: 'RA211100101',
      department: 'CSE',
      isStudent: true,
      age: 21,
      email: 'abdul.haleem@srmist.edu.in',
      semester: 6,
      cgpa: 8.5
    }
  },
  {
    uid: '87654321',
    credentialData: {
      name: 'Priya Sharma',
      registerNo: 'RA211100102',
      department: 'ECE',
      isStudent: true,
      age: 20,
      email: 'priya.sharma@srmist.edu.in',
      semester: 6,
      cgpa: 9.2
    }
  },
  {
    uid: 'ABCD1234',
    credentialData: {
      name: 'Rajesh Kumar',
      registerNo: 'RA211100103',
      department: 'MECH',
      isStudent: true,
      age: 22,
      email: 'rajesh.kumar@srmist.edu.in',
      semester: 7,
      cgpa: 7.8
    }
  },
  {
    uid: '5678EFGH',
    credentialData: {
      name: 'Ananya Reddy',
      registerNo: 'RA211100104',
      department: 'CSE',
      isStudent: true,
      age: 21,
      email: 'ananya.reddy@srmist.edu.in',
      semester: 6,
      cgpa: 9.0
    }
  }
];

async function seedDatabase() {
  try {
    console.log('Connecting to MongoDB...');
    const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/vc-system';
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB\n');

    // Clear existing data
    console.log('Clearing existing data...');
    await DIDMapping.deleteMany({});
    await Credential.deleteMany({});
    console.log('Existing data cleared\n');

    // Check for issuer private key
    if (!process.env.ISSUER_PRIVATE_KEY) {
      console.error('ERROR: ISSUER_PRIVATE_KEY not found in .env file');
      console.log('Please run: node scripts/generate-wallet.js');
      process.exit(1);
    }

    console.log('Seeding student data...\n');

    for (const student of sampleStudents) {
      console.log(`Processing: ${student.credentialData.name}`);

      // Create DID mapping
      const did = generateDID(student.credentialData.registerNo);
      const mapping = new DIDMapping({
        uid: student.uid,
        did,
        studentInfo: {
          name: student.credentialData.name,
          registerNo: student.credentialData.registerNo,
          department: student.credentialData.department
        }
      });
      await mapping.save();

      // Generate and sign credential
      const vcId = generateVCId();
      const signature = await signCredential(
        student.credentialData,
        process.env.ISSUER_PRIVATE_KEY
      );

      // Create credential
      const credential = new Credential({
        vcId,
        did,
        credentialData: student.credentialData,
        signature,
        issuer: process.env.ISSUER_ADDRESS || 'did:campus:issuer',
        expiresAt: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000)
      });

      await credential.save();

      console.log(`  ✓ Created DID: ${did}`);
      console.log(`  ✓ Created VC: ${vcId}`);
      console.log(`  ✓ UID: ${student.uid}\n`);
    }

    console.log('=================================');
    console.log('Database seeded successfully!');
    console.log(`Total students: ${sampleStudents.length}`);
    console.log('=================================\n');

    console.log('Sample UIDs for testing:');
    sampleStudents.forEach(student => {
      console.log(`  ${student.uid} - ${student.credentialData.name}`);
    });

    process.exit(0);
  } catch (error) {
    console.error('Seeding error:', error);
    process.exit(1);
  }
}

seedDatabase();
