# 🆔 Smart Campus Identity System
## Selective Disclosure using Verifiable Credentials on Blockchain with RFID

[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D18.0.0-brightgreen.svg)](https://nodejs.org/)
[![React](https://img.shields.io/badge/react-18.x-blue.svg)](https://reactjs.org/)
[![Solidity](https://img.shields.io/badge/solidity-0.8.20-orange.svg)](https://soliditylang.org/)

A complete, production-ready digital identity verification system that combines **Blockchain**, **Verifiable Credentials (VCs)**, **Cryptography**, and **IoT (RFID)** to enable privacy-preserving authentication with selective disclosure.

## 📌 Project Overview

This system implements a **Smart Campus Identity** solution where:

1. **Student taps RFID card** on ESP32 reader
2. **Backend maps RFID UID** to Decentralized Identifier (DID)
3. **Verifiable Credential** is fetched from storage
4. **Selective Disclosure**: Only requested fields are shared
5. **Cryptographic Verification**: Signature is verified
6. **Blockchain Validation**: VC hash is checked on-chain
7. **Result**: Verifier receives TRUE/FALSE + disclosed data

### 🎯 Key Features

- ✅ **Selective Disclosure**: Share only required attributes
- ✅ **Blockchain Verification**: Tamper-proof credential registry
- ✅ **Cryptographic Signatures**: secp256k1 (Ethereum standard)
- ✅ **RFID Integration**: Real hardware authentication
- ✅ **Professional UI**: Clean React + Tailwind interface
- ✅ **Docker Ready**: Complete containerization
- ✅ **Production Grade**: Error handling, logging, security

---

## 🏗️ Architecture

```
┌─────────────┐
│  RFID Card  │
└──────┬──────┘
       │
┌──────▼──────────┐
│ ESP32 + RC522   │
│  RFID Reader    │
└──────┬──────────┘
       │ HTTP POST
┌──────▼──────────┐
│     Backend     │
│  (Node.js +     │
│   Express +     │
│   MongoDB)      │
└────┬─────┬──────┘
     │     │
     │     └──────────┐
┌────▼─────────┐   ┌─▼───────────┐
│  Blockchain  │   │  Frontend   │
│  (Ethereum   │   │  (React +   │
│   Hardhat)   │   │  Tailwind)  │
└──────────────┘   └─────────────┘
```

---

## 🛠️ Technology Stack

| Component | Technology |
|-----------|------------|
| **Backend** | Node.js, Express, MongoDB (Mongoose) |
| **Frontend** | React, Vite, Tailwind CSS |
| **Blockchain** | Ethereum, Hardhat, Solidity 0.8.20 |
| **Cryptography** | ethers.js (secp256k1), SHA-256 |
| **IoT** | ESP32, RC522 RFID, Arduino |
| **DevOps** | Docker, Docker Compose |

---

## 📁 Project Structure

```
.
├── backend/                 # Node.js backend server
│   ├── src/
│   │   ├── controllers/     # Request handlers
│   │   ├── models/          # MongoDB schemas
│   │   ├── routes/          # API routes
│   │   ├── utils/           # Crypto & blockchain utils
│   │   └── server.js        # Main server file
│   ├── package.json
│   └── .env.example
│
├── contracts/               # Ethereum smart contracts
│   ├── contracts/
│   │   └── VCRegistry.sol   # VC registry contract
│   ├── scripts/
│   │   └── deploy.js        # Deployment script
│   ├── hardhat.config.js
│   └── package.json
│
├── frontend/                # React frontend
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── pages/           # Page components
│   │   ├── utils/           # API utilities
│   │   └── App.jsx          # Main app
│   ├── package.json
│   ├── vite.config.js
│   └── tailwind.config.js
│
├── rfid-firmware/           # ESP32 Arduino code
│   ├── rfid_reader.ino      # Main firmware
│   └── README.md            # Hardware setup
│
├── wallet/                  # Cryptographic wallets
│   └── issuer-wallet.example.json
│
├── scripts/                 # Utility scripts
│   ├── generate-wallet.js   # Generate issuer wallet
│   └── seed.js              # Seed sample data
│
├── docker/                  # Docker configurations
│   ├── Dockerfile.backend
│   ├── Dockerfile.frontend
│   └── Dockerfile.blockchain
│
├── docker-compose.yml       # Docker orchestration
└── README.md               # This file
```

---

## 🚀 Quick Start

### Prerequisites

- **Node.js** >= 18.x
- **Docker** & Docker Compose
- **MongoDB** (or use Docker)
- **Arduino IDE** (for ESP32)
- **ESP32 + RC522 RFID** hardware (optional)

### 1. Clone Repository

```bash
git clone <repository-url>
cd end-sem-project
```

### 2. Generate Issuer Wallet

```bash
cd scripts
node generate-wallet.js
```

This creates a wallet with private key and address. **Save the output securely!**

### 3. Configure Backend

```bash
cd ../backend
cp .env.example .env
```

Edit `.env` and add:
- `ISSUER_PRIVATE_KEY` (from step 2)
- `ISSUER_ADDRESS` (from step 2)
- Other configurations as needed

### 4. Install Dependencies

```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install

# Contracts
cd ../contracts
npm install
```

### 5. Start with Docker Compose

```bash
# From project root
docker-compose up --build
```

This starts:
- **MongoDB** on `localhost:27017`
- **Blockchain** on `localhost:8545`
- **Backend** on `localhost:5000`
- **Frontend** on `localhost:3000`

### 6. Deploy Smart Contract

```bash
# In a new terminal
cd contracts
npx hardhat node    # If not using Docker

# In another terminal
npx hardhat run scripts/deploy.js --network localhost
```

Copy the deployed contract address to `backend/.env`:
```
CONTRACT_ADDRESS=0x...
```

### 7. Seed Sample Data

```bash
cd scripts
node seed.js
```

This creates sample students with credentials.

### 8. Access Application

Open browser: **http://localhost:3000**

---

## 📱 Using the System

### Admin: Issue Credential

1. Go to "Issue Credential" tab
2. Fill in student details:
   - RFID UID
   - Name, Register No, Department
   - Age, Email, Semester, CGPA
3. Click "Issue Credential"
4. Credential is signed and registered on blockchain

### Scanner: RFID Scan

1. Go to "RFID Scanner" tab
2. Enter UID (or use real ESP32)
3. System identifies student and shows details

### Verifier: Verify Credential

1. Go to "Verify Credential" tab
2. Enter VC ID
3. Select fields to verify (selective disclosure)
4. System verifies signature and blockchain
5. Shows only requested fields

---

## 🔧 ESP32 RFID Setup

See detailed instructions in [`rfid-firmware/README.md`](rfid-firmware/README.md)

### Quick Setup:

1. Wire RC522 to ESP32 as per diagram
2. Install Arduino libraries: `MFRC522`, `ArduinoJson`
3. Edit WiFi credentials in `rfid_reader.ino`
4. Upload to ESP32
5. Tap RFID card!

---

## 🧪 Testing

### Test RFID Scan

```bash
curl -X POST http://localhost:5000/api/scan \
  -H "Content-Type: application/json" \
  -d '{"uid": "12345678"}'
```

### Test Credential Verification

```bash
curl -X POST http://localhost:5000/api/verify \
  -H "Content-Type: application/json" \
  -d '{
    "vcId": "vc:campus:...",
    "requestedFields": ["name", "department", "isStudent"]
  }'
```

---

## 🔐 Security Features

1. **Cryptographic Signatures**: Every credential is signed with secp256k1
2. **Blockchain Integrity**: Credential hashes stored on immutable ledger
3. **Selective Disclosure**: Share only necessary information
4. **Private Key Security**: Never exposed to frontend
5. **HTTPS Ready**: Use reverse proxy for production

---

## 🔄 API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/scan` | POST | Handle RFID scan |
| `/api/issue` | POST | Issue new credential |
| `/api/credential/:did` | GET | Get credential by DID |
| `/api/verify` | POST | Verify credential with selective disclosure |
| `/api/status/:vcId` | GET | Get verification status |
| `/api/students` | GET | List all students |

---

## 🎓 Use Cases

- **Library Access Control**: Verify student status only
- **Exam Hall Entry**: Verify student + semester
- **Age Verification**: Disclose only age, nothing else
- **Department Access**: Share department + register number
- **Digital ID**: Complete credential with consent

---

## 📊 Database Schema

### DIDMapping Collection
```javascript
{
  uid: String,           // RFID card UID
  did: String,           // Decentralized Identifier
  studentInfo: {
    name: String,
    registerNo: String,
    department: String
  }
}
```

### Credential Collection
```javascript
{
  vcId: String,          // Unique VC identifier
  did: String,           // Owner's DID
  credentialData: {      // Actual data
    name, registerNo, department,
    isStudent, age, email, semester, cgpa
  },
  signature: String,     // Cryptographic signature
  issuer: String,        // Issuer address
  blockchainHash: String // Blockchain tx hash
}
```

---

## 🐛 Troubleshooting

### Backend won't start
- Check MongoDB is running: `docker ps`
- Verify `.env` file exists with correct values
- Check port 5000 is not in use

### Blockchain connection failed
- Ensure Hardhat node is running
- Check `CONTRACT_ADDRESS` in `.env`
- Verify contract is deployed

### RFID not reading
- Check ESP32 wiring (see firmware README)
- Verify WiFi credentials
- Check backend URL in firmware

### Docker issues
- Run: `docker-compose down -v`
- Then: `docker-compose up --build`

---

## 🎯 Future Enhancements

- [ ] Add QR code as alternative to RFID
- [ ] Implement credential revocation
- [ ] Add biometric verification
- [ ] Multi-issuer support
- [ ] Mobile app for students
- [ ] Integration with institutional databases

---

## 📚 References

- [W3C Verifiable Credentials](https://www.w3.org/TR/vc-data-model/)
- [Decentralized Identifiers (DIDs)](https://www.w3.org/TR/did-core/)
- [Ethereum Development](https://ethereum.org/en/developers/)
- [ethers.js Documentation](https://docs.ethers.org/)

---

## 👥 Authors

**Abdul Haleem Haja Shareef**
Department of Computer Science & Engineering
SRM Institute of Science & Technology, Tiruchirappalli

---

## 📜 License

This project is for academic and research purposes.

---

## 🙏 Acknowledgments

Built as part of end-semester project demonstrating:
- Blockchain technology
- Cryptographic primitives
- IoT integration
- Privacy-preserving systems
- Full-stack development

---

## 📞 Support

For issues or questions:
1. Check the troubleshooting section
2. Review component-specific READMEs
3. Verify environment configuration
4. Check Docker logs: `docker-compose logs`

---

**🚀 Happy Building!**
