# Quick Start Guide

## 🚀 Get Started in 5 Minutes

### Prerequisites Check

```bash
# Check Node.js version (need >= 18.x)
node --version

# Check if Docker is installed (optional)
docker --version
```

### Option A: Docker Setup (Easiest)

```bash
# 1. Clone & enter directory
git clone <your-repo-url>
cd end-sem-project

# 2. Generate wallet
cd scripts
node generate-wallet.js
# Save the ISSUER_PRIVATE_KEY and ISSUER_ADDRESS shown

# 3. Update backend/.env
cd ../backend
# Edit .env and add the keys from step 2

# 4. Start everything
cd ..
docker-compose up

# 5. In a new terminal, deploy contract
cd contracts
npm install
npx hardhat run scripts/deploy.js --network localhost
# Copy the CONTRACT_ADDRESS and add to backend/.env

# 6. Restart backend to load contract address
docker-compose restart backend

# 7. Seed sample data
cd scripts
node seed.js

# 8. Done! Open http://localhost:3000
```

### Option B: Manual Setup (More Control)

```bash
# 1. Run setup script
chmod +x setup.sh
./setup.sh
# Follow the instructions shown

# 2. Start MongoDB
docker-compose up mongodb
# OR install and run MongoDB locally

# 3. Start Blockchain (Terminal 1)
cd contracts
npx hardhat node

# 4. Deploy Contract (Terminal 2)
cd contracts
npx hardhat run scripts/deploy.js --network localhost
# Add CONTRACT_ADDRESS to backend/.env

# 5. Start Backend (Terminal 3)
cd backend
npm run dev

# 6. Start Frontend (Terminal 4)
cd frontend
npm run dev

# 7. Seed Data (Terminal 5)
cd scripts
node seed.js

# Done! Open http://localhost:3000
```

## 📝 Sample UIDs for Testing

After seeding, use these UIDs in RFID Scanner:

- `12345678` - Abdul Haleem (CSE)
- `87654321` - Priya Sharma (ECE)
- `ABCD1234` - Rajesh Kumar (MECH)
- `5678EFGH` - Ananya Reddy (CSE)

## 🧪 Test the System

### 1. RFID Scan Test
```bash
curl -X POST http://localhost:5000/api/scan \
  -H "Content-Type: application/json" \
  -d '{"uid": "12345678"}'
```

Expected: Student info with DID and VC ID

### 2. Get All Students
```bash
curl http://localhost:5000/api/students
```

Expected: List of all registered students

### 3. Verify Credential
Use the VC ID from step 1 and test in browser at:
http://localhost:3000 → Verify Credential tab

## ❓ Troubleshooting

### "Cannot connect to MongoDB"
```bash
docker-compose up mongodb
```

### "Contract not deployed"
```bash
cd contracts
npx hardhat run scripts/deploy.js --network localhost
```

### "ISSUER_PRIVATE_KEY not found"
```bash
cd scripts
node generate-wallet.js
# Add output to backend/.env
```

### Frontend not loading
```bash
# Check backend is running
curl http://localhost:5000/health
```

## 📚 Next Steps

1. ✅ **Issue New Credentials**: Go to "Issue Credential" tab
2. ✅ **Test Verification**: Go to "Verify Credential" tab
3. ✅ **Setup ESP32**: See `rfid-firmware/README.md`
4. ✅ **Read Full Docs**: See `README.md` and `SETUP.md`

## 🎯 Key Features to Try

- **Selective Disclosure**: In verification, select only some fields
- **Blockchain Verification**: Each credential is verified on-chain
- **Real-time Scanning**: Use RFID scanner (or simulator)
- **Admin Controls**: Issue and manage credentials

## 📞 Need Help?

- Full documentation: `README.md`
- Detailed setup: `SETUP.md`
- ESP32 setup: `rfid-firmware/README.md`
- API routes: Check `backend/src/routes/`

---

**Happy Building! 🚀**
