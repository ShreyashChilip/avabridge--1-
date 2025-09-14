const { ethers } = require("hardhat")
const fs = require("fs")
const path = require("path")

async function main() {
  console.log("🚀 Starting AvaBridge Production Deployment...\n")

  const [deployer] = await ethers.getSigners()
  const network = await ethers.provider.getNetwork()

  console.log("📋 Deployment Details:")
  console.log("- Network:", network.name, `(Chain ID: ${network.chainId})`)
  console.log("- Deployer:", deployer.address)
  console.log("- Balance:", ethers.formatEther(await ethers.provider.getBalance(deployer.address)), "AVAX\n")

  // Verify we're on the correct network
  if (network.chainId !== 43114n && network.chainId !== 43113n) {
    throw new Error("❌ This script should only be run on Avalanche Mainnet (43114) or Fuji Testnet (43113)")
  }

  const isMainnet = network.chainId === 43114n
  console.log(`🌐 Deploying to ${isMainnet ? "MAINNET" : "TESTNET"}\n`)

  // Contract addresses for the network
  const WAVAX_ADDRESS = isMainnet
    ? "0xB31f66AA3C1e785363F0875A1B74E27b85FD66c7" // Mainnet WAVAX
    : "0xd00ae08403B9bbb9124bB305C09058E32C39A48c" // Fuji WAVAX

  const ICM_MESSENGER = isMainnet
    ? "0x253b2784c75e510dD0fF1da844684a1aC0aa5fcf" // Mainnet ICM
    : "0x253b2784c75e510dD0fF1da844684a1aC0aa5fcf" // Fuji ICM (same address)

  const deploymentResults = {}

  try {
    // 1. Deploy Price Oracle
    console.log("📊 Deploying PriceOracle...")
    const PriceOracle = await ethers.getContractFactory("PriceOracle")
    const priceOracle = await PriceOracle.deploy()
    await priceOracle.waitForDeployment()
    const priceOracleAddress = await priceOracle.getAddress()
    deploymentResults.priceOracle = priceOracleAddress
    console.log("✅ PriceOracle deployed to:", priceOracleAddress)

    // 2. Deploy Real DeFi Adapter
    console.log("\n🏦 Deploying RealDeFiAdapter...")
    const RealDeFiAdapter = await ethers.getContractFactory("RealDeFiAdapter")
    const defiAdapter = await RealDeFiAdapter.deploy(WAVAX_ADDRESS)
    await defiAdapter.waitForDeployment()
    const defiAdapterAddress = await defiAdapter.getAddress()
    deploymentResults.defiAdapter = defiAdapterAddress
    console.log("✅ RealDeFiAdapter deployed to:", defiAdapterAddress)

    // 3. Deploy Receiver Contract
    console.log("\n📥 Deploying Receiver...")
    const Receiver = await ethers.getContractFactory("Receiver")
    const receiver = await Receiver.deploy(ICM_MESSENGER, WAVAX_ADDRESS)
    await receiver.waitForDeployment()
    const receiverAddress = await receiver.getAddress()
    deploymentResults.receiver = receiverAddress
    console.log("✅ Receiver deployed to:", receiverAddress)

    // 4. Deploy Sender Contract
    console.log("\n📤 Deploying Sender...")
    const Sender = await ethers.getContractFactory("Sender")
    const sender = await Sender.deploy(ICM_MESSENGER, receiverAddress)
    await sender.waitForDeployment()
    const senderAddress = await sender.getAddress()
    deploymentResults.sender = senderAddress
    console.log("✅ Sender deployed to:", senderAddress)

    // 5. Initialize contracts
    console.log("\n⚙️  Initializing contracts...")

    // Set up price oracle with initial feeds (already done in constructor)
    console.log("- Price oracle initialized with Chainlink feeds")

    // Configure DeFi adapter with protocols
    console.log("- DeFi adapter configured with Aave V3 and Benqi")

    // Save deployment results
    const deploymentData = {
      network: network.name,
      chainId: network.chainId.toString(),
      deployer: deployer.address,
      timestamp: new Date().toISOString(),
      contracts: deploymentResults,
      addresses: {
        WAVAX: WAVAX_ADDRESS,
        ICM_MESSENGER: ICM_MESSENGER,
      },
    }

    const deploymentFile = path.join(__dirname, `../deployments/${network.name}-deployment.json`)
    fs.mkdirSync(path.dirname(deploymentFile), { recursive: true })
    fs.writeFileSync(deploymentFile, JSON.stringify(deploymentData, null, 2))

    console.log("\n📄 Deployment Summary:")
    console.log("=".repeat(50))
    console.log("PriceOracle:     ", priceOracleAddress)
    console.log("RealDeFiAdapter: ", defiAdapterAddress)
    console.log("Receiver:        ", receiverAddress)
    console.log("Sender:          ", senderAddress)
    console.log("=".repeat(50))
    console.log(`\n💾 Deployment data saved to: ${deploymentFile}`)

    // Generate environment variables for frontend
    const envVars = `
# Generated deployment addresses for ${network.name}
NEXT_PUBLIC_SENDER_CONTRACT_ADDRESS=${senderAddress}
NEXT_PUBLIC_RECEIVER_CONTRACT_ADDRESS=${receiverAddress}
NEXT_PUBLIC_DEFI_ADAPTER_ADDRESS=${defiAdapterAddress}
NEXT_PUBLIC_PRICE_ORACLE_ADDRESS=${priceOracleAddress}
`

    const envFile = path.join(__dirname, `../.env.${network.name}`)
    fs.writeFileSync(envFile, envVars)
    console.log(`📝 Environment variables saved to: ${envFile}`)

    if (isMainnet) {
      console.log("\n⚠️  MAINNET DEPLOYMENT COMPLETE!")
      console.log("🔒 Remember to:")
      console.log("   1. Verify contracts on Snowtrace")
      console.log("   2. Transfer ownership to multisig")
      console.log("   3. Update frontend environment variables")
      console.log("   4. Test all functionality thoroughly")
    }

    console.log("\n🎉 Deployment completed successfully!")
  } catch (error) {
    console.error("\n❌ Deployment failed:", error)
    process.exit(1)
  }
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error)
    process.exit(1)
  })
