# 🆔 Smart Campus Identity System
## Selective Disclosure using Verifiable Credentials on Blockchain with RFID

[![Node.js](https://img.shields.io/badge/node-%3E%3D18.0.0-brightgreen.svg)](https://nodejs.org/)
[![React](https://img.shields.io/badge/react-18.x-blue.svg)](https://reactjs.org/)
[![Solidity](https://img.shields.io/badge/solidity-0.8.20-orange.svg)](https://soliditylang.org/)
[![License](https://img.shields.io/badge/license-Academic-blue.svg)](LICENSE)

**A complete, production-ready digital identity verification system combining Blockchain, Verifiable Credentials, Cryptography, and IoT (RFID).**

---

## 📌 Project Overview

This project implements a **privacy-preserving digital identity verification system** using:
- **Verifiable Credentials (VCs)** for digital identity
- **Blockchain** for tamper-proof verification
- **RFID** hardware for physical authentication
- **Selective Disclosure** to share only required attributes

### 🎯 Smart Campus Use Cases

- 📚 **Library Access**: Verify student status only
- 📝 **Exam Hall Entry**: Verify student + semester
- 🎓 **Department Access**: Share department + register number
- 🔞 **Age Verification**: Disclose only age attribute
- 🆔 **Digital ID**: Complete credential with user consent

### 🔁 System Flow

```
1. Student taps RFID card
   ↓
2. ESP32 reads RFID UID
   ↓
3. Backend maps UID → DID
   ↓
4. Backend fetches signed VC
   ↓
5. Verifier requests specific fields
   ↓
6. Backend returns ONLY requested data
   ↓
7. Signature verified (ethers.js)
   ↓
8. Blockchain hash checked
   ↓
9. Verifier gets TRUE/FALSE + disclosed data
```

---

## 🏗️ Architecture

```
┌─────────────┐
│  RFID Card  │ (Student ID)
└──────┬──────┘
       │
┌──────▼──────────┐
│ ESP32 + RC522   │ (IoT Reader)
│   WiFi Module   │
└──────┬──────────┘
       │ HTTP POST
       │
┌──────▼──────────┐
│    Backend      │
│  Node.js        │ ◄──── Frontend (React)
│  + Express      │        Web Interface
│  + MongoDB      │
└─┬───────────┬───┘
  │           │
  │           └────────────┐
  │                        │
┌─▼─────────────┐   ┌──────▼──────┐
│  Blockchain   │   │   Wallet    │
│  Ethereum     │   │  (Private   │
│  (Hardhat)    │   │   Keys)     │
└───────────────┘   └─────────────┘
```

---

## 🛠️ Technology Stack

| Layer | Technology |
|-------|------------|
| **Backend** | Node.js 18+, Express, MongoDB (Mongoose) |
| **Frontend** | React 18, Vite, Tailwind CSS |
| **Blockchain** | Ethereum, Hardhat, Solidity 0.8.20 |
| **Cryptography** | ethers.js (secp256k1), SHA-256 |
| **IoT** | ESP32, RC522 RFID, Arduino C++ |
| **DevOps** | Docker, Docker Compose |

---

## 📁 Project Structure

```
end-sem-project/
├── backend/              # Node.js + Express server
│   ├── src/
│   │   ├── controllers/  # API controllers
│   │   ├── models/       # MongoDB schemas
│   │   ├── routes/       # API routes
│   │   ├── utils/        # Crypto & blockchain utils
│   │   └── server.js     # Main server
│   └── package.json
│
├── contracts/            # Ethereum smart contracts
│   ├── contracts/
│   │   └── VCRegistry.sol
│   ├── scripts/deploy.js
│   └── hardhat.config.js
│
├── frontend/             # React web application
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── App.jsx
│   └── package.json
│
├── rfid-firmware/        # ESP32 Arduino code
│   ├── rfid_reader.ino
│   └── README.md
│
├── wallet/               # Cryptographic wallets
├── scripts/              # Utility scripts
│   ├── generate-wallet.js
│   └── seed.js
│
├── docker/               # Dockerfiles
└── docker-compose.yml    # Orchestration
```

---

## 🚀 Quick Start

### Prerequisites

- Node.js >= 18.x
- Docker & Docker Compose (recommended)
- Arduino IDE (for ESP32 - optional)

### Option 1: Docker Setup (Recommended)

```bash
# 1. Clone repository
git clone <repository-url>
cd end-sem-project

# 2. Run setup script
chmod +x setup.sh
./setup.sh

# 3. Add generated wallet credentials to backend/.env
# (The script will show you what to add)

# 4. Start all services
docker-compose up --build

# 5. Deploy smart contract (in new terminal)
cd contracts
npx hardhat run scripts/deploy.js --network localhost

# 6. Update backend/.env with CONTRACT_ADDRESS

# 7. Seed sample data
npm run seed

# 8. Open browser
# Frontend: http://localhost:3000
# Backend: http://localhost:5000
```

### Option 2: Manual Setup

```bash
# 1. Install dependencies
npm run setup:all

# 2. Generate wallet
npm run wallet:generate

# 3. Configure backend/.env with wallet credentials

# 4. Start MongoDB
# (Install and run locally or use Docker)

# 5. Start blockchain (Terminal 1)
npm run blockchain:node

# 6. Deploy contract (Terminal 2)
npm run blockchain:deploy

# 7. Start backend (Terminal 3)
npm run backend:dev

# 8. Start frontend (Terminal 4)
npm run frontend:dev

# 9. Seed data
npm run seed
```

---

## 🔧 Configuration

### Backend Environment Variables

Create `backend/.env`:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/vc-system
NODE_ENV=development

# Blockchain
BLOCKCHAIN_RPC_URL=http://localhost:8545
CONTRACT_ADDRESS=<deployed-contract-address>

# Issuer Wallet (from generate-wallet.js)
ISSUER_PRIVATE_KEY=0x...
ISSUER_ADDRESS=0x...

# JWT Secret
JWT_SECRET=your-secret-key
```

### Frontend Environment Variables

Create `frontend/.env`:

```env
VITE_API_URL=/api
```

---

## 📱 Using the Application

### 1. Issue Credentials (Admin)

1. Navigate to **"Issue Credential"** tab
2. Fill in student details:
   - RFID UID (e.g., `12345678`)
   - Name, Register Number, Department
   - Age, Email, Semester, CGPA
3. Click **"Issue Credential"**
4. System:
   - Creates DID mapping
   - Signs credential with private key
   - Registers hash on blockchain
   - Stores in MongoDB

### 2. Scan RFID

1. Navigate to **"RFID Scanner"** tab
2. Enter UID (or connect real ESP32)
3. System identifies student and shows:
   - Student name
   - Register number
   - Department
   - DID and VC ID

### 3. Verify Credentials

1. Navigate to **"Verify Credential"** tab
2. Enter VC ID
3. Select fields to verify (selective disclosure):
   - ✅ name
   - ✅ department
   - ✅ isStudent
   - ❌ age (not selected)
   - ❌ cgpa (not selected)
4. Click **"Verify Credential"**
5. System:
   - Verifies cryptographic signature
   - Checks blockchain hash
   - Returns only selected fields
   - Shows **VERIFIED ✓** or **NOT VERIFIED ✗**

---

## 🔌 ESP32 RFID Setup

### Hardware Wiring

```
RC522 Pin  →  ESP32 Pin
SDA        →  GPIO 5
SCK        →  GPIO 18
MOSI       →  GPIO 23
MISO       →  GPIO 19
IRQ        →  Not connected
GND        →  GND
RST        →  GPIO 22
3.3V       →  3.3V
```

### Software Setup

1. Install Arduino IDE
2. Add ESP32 board support
3. Install libraries:
   - `MFRC522`
   - `ArduinoJson`
4. Edit `rfid-firmware/rfid_reader.ino`:
   ```cpp
   const char* ssid = "YourWiFi";
   const char* password = "YourPassword";
   const char* serverUrl = "http://192.168.1.100:5000/api/scan";
   ```
5. Upload to ESP32
6. Open Serial Monitor (115200 baud)
7. Tap RFID card!

See detailed instructions: [`rfid-firmware/README.md`](rfid-firmware/README.md)

---

## 🧪 API Testing

### Scan RFID

```bash
curl -X POST http://localhost:5000/api/scan \
  -H "Content-Type: application/json" \
  -d '{"uid": "12345678"}'
```

### Issue Credential

```bash
curl -X POST http://localhost:5000/api/issue \
  -H "Content-Type: application/json" \
  -d '{
    "uid": "NEWUID123",
    "credentialData": {
      "name": "Test Student",
      "registerNo": "RA211100999",
      "department": "CSE",
      "isStudent": true,
      "age": 20,
      "email": "test@srmist.edu.in",
      "semester": 5,
      "cgpa": 8.0
    }
  }'
```

### Verify Credential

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

| Feature | Implementation |
|---------|----------------|
| **Digital Signatures** | secp256k1 (Ethereum standard) via ethers.js |
| **Hashing** | SHA-256 for credential data integrity |
| **Blockchain** | Immutable VC hash registry on Ethereum |
| **Selective Disclosure** | Field-level access control |
| **Private Key Security** | Server-side only, never exposed |
| **Data Minimization** | Share only requested attributes |

### Security Flow

```
Credential Data → SHA-256 Hash → Sign with Private Key
                                        ↓
                              Store hash on blockchain
                                        ↓
                          Verification: Compare hashes
```

---

## 📊 Database Schema

### DID Mapping

```javascript
{
  uid: "12345678",          // RFID card UID
  did: "did:campus:ra211100101",
  studentInfo: {
    name: "Abdul Haleem",
    registerNo: "RA211100101",
    department: "CSE"
  }
}
```

### Verifiable Credential

```javascript
{
  vcId: "vc:campus:1234567890:abcd",
  did: "did:campus:ra211100101",
  credentialData: {
    name: "Abdul Haleem",
    registerNo: "RA211100101",
    department: "CSE",
    isStudent: true,
    age: 21,
    email: "abdul@srmist.edu.in",
    semester: 6,
    cgpa: 8.5
  },
  signature: "0x...",      // Cryptographic signature
  issuer: "0x...",         // Issuer address
  blockchainHash: "0x...", // Blockchain tx hash
  isRevoked: false
}
```

---

## 🛠️ Troubleshooting

### Backend Issues

**MongoDB connection failed**
```bash
# Check MongoDB is running
docker ps | grep mongodb
# Or start MongoDB
docker-compose up mongodb
```

**Blockchain connection failed**
```bash
# Ensure Hardhat node is running
npm run blockchain:node
# Deploy contract if not deployed
npm run blockchain:deploy
```

### Frontend Issues

**API calls failing**
- Check backend is running on port 5000
- Verify CORS is enabled
- Check browser console for errors

### ESP32 Issues

**WiFi not connecting**
- Verify SSID and password
- Ensure 2.4GHz WiFi (not 5GHz)
- Check signal strength

**RFID not reading**
- Verify wiring (especially 3.3V, NOT 5V!)
- Test with different RFID cards
- Check Serial Monitor for errors

---

## 🎓 Academic Context

**Department:** Computer Science & Engineering
**Institution:** SRM Institute of Science & Technology, Tiruchirappalli
**Project Type:** End-Semester Project

### Key Concepts Demonstrated

1. **Blockchain Technology**: Smart contracts, immutability, decentralization
2. **Cryptography**: Digital signatures, hashing, key management
3. **IoT Integration**: ESP32, RFID, hardware-software communication
4. **Privacy Engineering**: Selective disclosure, data minimization
5. **Full-Stack Development**: React, Node.js, MongoDB, Docker

---

## 📚 References

- [W3C Verifiable Credentials Data Model](https://www.w3.org/TR/vc-data-model/)
- [Decentralized Identifiers (DIDs) v1.0](https://www.w3.org/TR/did-core/)
- [Ethereum Development Documentation](https://ethereum.org/en/developers/)
- [ethers.js Documentation](https://docs.ethers.org/)
- [Hardhat Development Environment](https://hardhat.org/)

---

## 👥 Authors

**Abdul Haleem Haja Shareef**
Department of Computer Science & Engineering
SRM Institute of Science & Technology, Tiruchirappalli

---

## 📜 License

This project is developed for **academic and research purposes only**.

---

## 🙏 Acknowledgments

This project demonstrates the integration of:
- Modern blockchain technology
- Privacy-preserving cryptography
- IoT hardware integration
- Professional full-stack development practices

Built to showcase real-world applications of decentralized identity systems in educational institutions.

---

## 📞 Support & Documentation

- **Setup Guide**: [SETUP.md](SETUP.md)
- **ESP32 Guide**: [rfid-firmware/README.md](rfid-firmware/README.md)
- **API Documentation**: See backend/src/routes/

For detailed setup instructions, troubleshooting, and API documentation, refer to [SETUP.md](SETUP.md).

---

**⭐ If this project helped you understand blockchain, VCs, or IoT integration, please star the repository!**

**🚀 Happy Learning & Building!**
