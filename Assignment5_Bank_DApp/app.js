const BANK_ABI = [
  "function deposit() payable",
  "function withdraw(uint256 amount)",
  "function checkBalance() view returns (uint256)",
  "event Deposit(address indexed owner, uint256 amount)",
  "event Withdraw(address indexed owner, uint256 amount)"
];

let provider;
let signer;
let bank;
let account;

const $ = (id) => document.getElementById(id);
function showMessage(text, type = "") {
  const el = $("message");
  el.textContent = text;
  el.className = `message ${type}`;
}
function setWalletStatus(text, connected = false) {
  $("walletStatus").textContent = text;
  document.querySelector(".status-dot").style.background = connected ? "#18a66a" : "#f0ad4e";
}
function requireWallet() {
  if (!signer) throw new Error("กรุณาเชื่อมต่อ MetaMask ก่อน");
  if (!bank) throw new Error("กรุณาเชื่อมต่อ Smart Contract ก่อน");
}
async function connectWallet() {
  try {
    if (!window.ethereum) throw new Error("ไม่พบ MetaMask กรุณาติดตั้งส่วนขยาย MetaMask");
    provider = new ethers.BrowserProvider(window.ethereum);
    await provider.send("eth_requestAccounts", []);
    signer = await provider.getSigner();
    account = await signer.getAddress();
    $("connectBtn").textContent = `${account.slice(0, 6)}...${account.slice(-4)}`;
    setWalletStatus("เชื่อมต่อกระเป๋าแล้ว", true);
    showMessage("เชื่อมต่อ MetaMask สำเร็จ: " + account, "success");
    if (bank) await refreshBalance();
  } catch (err) {
    showMessage(err.message || String(err), "error");
  }
}
async function loadContract() {
  try {
    if (!signer) throw new Error("กรุณาเชื่อมต่อ MetaMask ก่อน");
    const address = $("contractAddress").value.trim();
    if (!ethers.isAddress(address)) throw new Error("กรุณากรอก Contract Address ที่ถูกต้อง");
    bank = new ethers.Contract(address, BANK_ABI, signer);
    await bank.checkBalance();
    $("contractStatus").textContent = "เชื่อมต่อ Smart Contract สำเร็จ";
    $("contractStatus").style.color = "#169b62";
    showMessage("เชื่อมต่อ Smart Contract สำเร็จแล้ว", "success");
    await refreshBalance();
  } catch (err) {
    bank = null;
    $("contractStatus").textContent = "เชื่อมต่อไม่สำเร็จ: " + (err.shortMessage || err.message || err);
    $("contractStatus").style.color = "#b42318";
    showMessage(err.shortMessage || err.message || String(err), "error");
  }
}
async function refreshBalance() {
  try {
    requireWallet();
    const amount = await bank.checkBalance();
    $("balance").textContent = Number(ethers.formatEther(amount)).toFixed(4);
  } catch (err) {
    showMessage(err.shortMessage || err.message || String(err), "error");
  }
}
async function deposit() {
  try {
    requireWallet();
    const value = $("depositAmount").value;
    if (!value || Number(value) <= 0) throw new Error("กรุณาระบุจำนวน ETH ที่มากกว่า 0");
    showMessage("กำลังส่งคำขอฝากเงิน กรุณายืนยันใน MetaMask...");
    const tx = await bank.deposit({ value: ethers.parseEther(value) });
    showMessage("ส่งธุรกรรมแล้ว กำลังรอการยืนยัน: " + tx.hash);
    await tx.wait();
    await refreshBalance();
    showMessage("ฝากเงินสำเร็จ! Transaction: " + tx.hash, "success");
    $("depositAmount").value = "";
  } catch (err) {
    showMessage(err.shortMessage || err.reason || err.message || String(err), "error");
  }
}
async function withdraw() {
  try {
    requireWallet();
    const value = $("withdrawAmount").value;
    if (!value || Number(value) <= 0) throw new Error("กรุณาระบุจำนวน ETH ที่มากกว่า 0");
    showMessage("กำลังส่งคำขอถอนเงิน กรุณายืนยันใน MetaMask...");
    const tx = await bank.withdraw(ethers.parseEther(value));
    showMessage("ส่งธุรกรรมแล้ว กำลังรอการยืนยัน: " + tx.hash);
    await tx.wait();
    await refreshBalance();
    showMessage("ถอนเงินสำเร็จ! Transaction: " + tx.hash, "success");
    $("withdrawAmount").value = "";
  } catch (err) {
    showMessage(err.shortMessage || err.reason || err.message || String(err), "error");
  }
}

$("connectBtn").addEventListener("click", connectWallet);
$("loadContractBtn").addEventListener("click", loadContract);
$("refreshBtn").addEventListener("click", refreshBalance);
$("depositBtn").addEventListener("click", deposit);
$("withdrawBtn").addEventListener("click", withdraw);

if (window.ethereum) {
  window.ethereum.on("accountsChanged", () => window.location.reload());
  window.ethereum.on("chainChanged", () => window.location.reload());
}
