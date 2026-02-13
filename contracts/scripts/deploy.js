const hre = require("hardhat");
const fs = require("fs");
const path = require("path");

async function main() {
  console.log("Deploying VCRegistry contract...");

  const [deployer] = await hre.ethers.getSigners();
  console.log("Deploying with account:", deployer.address);

  const VCRegistry = await hre.ethers.getContractFactory("VCRegistry");
  const vcRegistry = await VCRegistry.deploy();

  await vcRegistry.waitForDeployment();

  const contractAddress = await vcRegistry.getAddress();
  console.log("VCRegistry deployed to:", contractAddress);

  // Save contract address and ABI
  const deploymentInfo = {
    address: contractAddress,
    deployer: deployer.address,
    network: hre.network.name,
    timestamp: new Date().toISOString()
  };

  const deploymentsDir = path.join(__dirname, "../deployments");
  if (!fs.existsSync(deploymentsDir)) {
    fs.mkdirSync(deploymentsDir);
  }

  fs.writeFileSync(
    path.join(deploymentsDir, "VCRegistry.json"),
    JSON.stringify(deploymentInfo, null, 2)
  );

  // Copy ABI to backend
  const artifactPath = path.join(__dirname, "../artifacts/contracts/VCRegistry.sol/VCRegistry.json");
  const artifact = JSON.parse(fs.readFileSync(artifactPath, "utf8"));

  const backendDir = path.join(__dirname, "../../backend/src/contracts");
  if (!fs.existsSync(backendDir)) {
    fs.mkdirSync(backendDir, { recursive: true });
  }

  fs.writeFileSync(
    path.join(backendDir, "VCRegistry.json"),
    JSON.stringify({ abi: artifact.abi, address: contractAddress }, null, 2)
  );

  console.log("Deployment info saved to deployments/VCRegistry.json");
  console.log("Contract ABI copied to backend/src/contracts/");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
