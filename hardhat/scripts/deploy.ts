import { network } from "hardhat";

const { viem } = await network.connect({
  network: "localhost",
});

async function main() {
  console.log("Deploying contract Hello...");

  const contract = await viem.deployContract("Hello");

  console.log("Contract deployed at:", contract.address);

  // ✅ state-changing function → write
  const txHash = await contract.write.sayHello();

  console.log("Transaction hash:", txHash);
}

main().catch(console.error);
