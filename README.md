🆔 Selective Disclosure using Verifiable Credentials on Blockchain with RFID

📌 Project Overview

This project implements a privacy-preserving digital identity verification system using Verifiable Credentials (VCs) and Blockchain, integrated with RFID-based hardware authentication.
It enables users to prove only required attributes (selective disclosure) without exposing full personal data.

The system is designed for Smart Campus applications such as:

Library access

Exam hall verification

Student authentication

Digital identity verification



---

🚀 Motivation

Traditional identity systems force users to share complete personal data even when partial verification is enough. This leads to:

Privacy leakage

Data misuse

Centralized control

Security risks


Our solution ensures:

User-owned digital identity

Decentralized trust

Minimum data exposure

Real-time verification using low-cost hardware



---

🧩 System Architecture

RFID Card
   ↓
ESP32 + RC522
   ↓
Backend Server
   ↓
Blockchain (VC Registry)
   ↓
Verifier Web Application


---

🔁 Working Flow

1. Student taps RFID card


2. RC522 reads RFID UID


3. ESP32 sends UID to backend


4. UID mapped to DID (Decentralized Identifier)


5. VC is fetched from user wallet


6. User shares only required attributes


7. Blockchain verifies VC authenticity


8. Verifier receives verification result




---

🛠️ Hardware Used

Component	Purpose

ESP32	Main IoT controller
RC522 RFID Reader	Reads ID card UID
College RFID Card	Identity token
Jumper wires	Connections



---

🔐 Security Technologies

Technology	Role

Public Key Cryptography	Verifies issuer identity
SHA-256 Hashing	Ensures data integrity
Zero-Knowledge Proof (Concept)	Enables selective disclosure
Blockchain	Stores tamper-proof verification data



---

🧪 Dataset

Each student has a Verifiable Credential in JSON format:

{
  "name": "Abdul Haleem",
  "registerNo": "RA211100101",
  "department": "CSE",
  "isStudent": true,
  "age": 21
}

Only selected fields are disclosed during verification.


---

📦 Tools & Technologies

Category	Tools

Programming	Python, JavaScript
IoT	ESP32, Arduino IDE
Blockchain	Ethereum / Hyperledger
Backend	Flask / Node.js
Database	JSON / MongoDB
Hardware Interface	SPI, Serial
Frontend	HTML, JavaScript



---

🎯 Expected Outcomes

Privacy-preserving identity verification

Reduced data exposure

Decentralized trust

Smart campus integration

Real-time hardware-based authentication



---

📚 Research References (2023–2025)

W3C Verifiable Credentials Data Model (2023)

IEEE Transactions on Blockchain Identity (2024)

ACM Transactions on Privacy-Preserving Authentication (2025)

Springer: Decentralized Identity Systems (2024)

Elsevier: Zero-Knowledge Proofs in Digital Identity (2023)



---

🧑‍💻 Authors

Abdul Haleem

Team Members (Add)


Department of CSE
SRM Institute of Science & Technology, Tiruchirappalli


---

📜 License

This project is for academic and research purposes only.


---

🏁 Final Note

This project combines:

Blockchain

Cryptography

IoT

Privacy Engineering


to build a real-world digital identity system.

🚀# end-sem-project
