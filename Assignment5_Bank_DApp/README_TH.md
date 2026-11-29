# Assignment 5 — Bank DApp

เว็บ DApp สำหรับใช้งาน Smart Contract ระบบธนาคาร โดยเชื่อมต่อ MetaMask และ Smart Contract บน Ethereum-compatible network

## ความสามารถ
- เชื่อมต่อกระเป๋า MetaMask
- เชื่อมต่อ Smart Contract ด้วย Contract Address
- Deposit: ฝาก ETH
- Withdraw: ถอน ETH
- CheckBalance: ตรวจสอบยอดเงินของ address ที่เชื่อมต่ออยู่
- แสดงรหัสนักศึกษาและชื่อ-สกุลบนหน้าเว็บ

## 1. Deploy Smart Contract ด้วย Remix
1. เข้า https://remix.ethereum.org/
2. สร้างไฟล์ `Bank.sol` แล้วคัดลอกโค้ดจากโฟลเดอร์ `contracts`
3. เปิดแท็บ Solidity Compiler เลือก compiler เวอร์ชัน 0.8.x แล้วกด Compile
4. เปิด Deploy & Run Transactions เลือก Environment ให้ตรงกับเครือข่าย MetaMask
5. กด Deploy และยืนยันธุรกรรมใน MetaMask
6. คัดลอก Deployed Contract Address

## 2. ตั้งค่าเว็บ
1. เปิด `index.html` ผ่านเว็บเซิร์ฟเวอร์ เช่น VS Code Live Server หรือ deploy โฟลเดอร์นี้ขึ้น GitHub Pages
2. แก้ข้อความ `กรอกรหัสนักศึกษา` และ `กรอกชื่อและนามสกุล` ใน `index.html` ให้เป็นข้อมูลของตนเอง
3. กดปุ่มเชื่อมต่อ MetaMask
4. วาง Contract Address ที่ได้จาก Remix แล้วกดเชื่อมต่อ Contract
5. ทดลองฝากเงิน ถอนเงิน และอัปเดตยอดคงเหลือ

## 3. ทดสอบการทำงาน
- ฝากเงิน: ใส่จำนวน ETH มากกว่า 0 แล้วกดยืนยัน จากนั้นอนุมัติใน MetaMask
- ตรวจสอบยอดเงิน: กดปุ่มอัปเดตยอดเงิน ระบบเรียก `checkBalance()`
- ถอนเงิน: ใส่จำนวนไม่เกินยอดคงเหลือ แล้วกดยืนยันใน MetaMask

## 4. เผยแพร่ด้วย GitHub Pages
1. สร้าง GitHub repository ใหม่
2. อัปโหลด `index.html`, `style.css`, `app.js` และโฟลเดอร์ `contracts`
3. ไปที่ Settings → Pages
4. เลือก Deploy from a branch → `main` → `/ (root)` แล้ว Save
5. รอ GitHub Pages เผยแพร่ แล้วเปิด URL ที่ระบบแสดง
6. ส่ง URL เว็บไซต์และภาพหน้าจอการทดสอบในระบบ dLearning

## ข้อควรทราบ
- เว็บนี้เป็นส่วนติดต่อผู้ใช้ (Frontend) ส่วนการเก็บยอดเงินทำงานใน Smart Contract
- MetaMask ต้องอยู่บนเครือข่ายเดียวกับที่ Deploy Contract
- ETH ที่ฝากจะถูกส่งเข้า Contract จริงบนเครือข่ายที่เลือก ควรทดลองบนเครือข่ายทดสอบ (Testnet) ก่อน
- Contract ตัวอย่างนี้ไม่มีระบบผู้ดูแลหรือดอกเบี้ย และ `checkBalance()` แสดงยอดที่บันทึกไว้สำหรับผู้เรียกฟังก์ชันเท่านั้น
