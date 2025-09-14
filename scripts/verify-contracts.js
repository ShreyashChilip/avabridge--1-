const { run, ethers } = require("hardhat")
const fs = require("fs")
const path = require("path")

async function main() {
  const network = await ethers.provider.getNetwork()
  const deploymentFile = path.join(__dirname, `../deployments/${network.name}-deployment.json`)

  if (!fs.existsSync(deploymentFile)) {
    throw new Error(`Deployment file not found: ${deploymentFile}`)
  }

  const deployment = JSON.parse(fs.readFileSync(deploymentFile, "utf8"))
  console.log(`🔍 Verifying contracts on ${network.name}...\n`)

  const contracts = [
    {
      name: "PriceOracle",
      address: deployment.contracts.priceOracle,
      constructorArguments: [],
    },
    {
      name: "RealDeFiAdapter",
      address: deployment.contracts.defiAdapter,
      constructorArguments: [deployment.addresses.WAVAX],
    },
    {
      name: "Receiver",
      address: deployment.contracts.receiver,
      constructorArguments: [deployment.addresses.ICM_MESSENGER, deployment.addresses.WAVAX],
    },
    {
      name: "Sender",
      address: deployment.contracts.sender,
      constructorArguments: [deployment.addresses.ICM_MESSENGER, deployment.contracts.receiver],
    },
  ]

  for (const contract of contracts) {
    try {
      console.log(`Verifying ${contract.name} at ${contract.address}...`)

      await run("verify:verify", {
        address: contract.address,
        constructorArguments: contract.constructorArguments,
      })

      console.log(`✅ ${contract.name} verified successfully`)
    } catch (error) {
      if (error.message.includes("Already Verified")) {
        console.log(`✅ ${contract.name} already verified`)
      } else {
        console.error(`❌ Failed to verify ${contract.name}:`, error.message)
      }
    }
  }

  console.log("\n🎉 Contract verification completed!")
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error)
    process.exit(1)
  })
