const express = require('express');
const router = express.Router();

let messages = [{ sender: 'admin', text: 'Welcome to Solid ChainGold Support. Please ask for the deposit wallet address here.' }];
let depositRequests = [];

router.post('/register', (req, res) => { res.json({ message: "OK" }); });
router.post('/login', (req, res) => {
  const { email, password } = req.body;
  if(email === "admin@chaingold.com" && password === "admin123456@") res.json({ message: "Admin", role: "admin" });
  else res.json({ message: "Client", role: "client" });
});

router.get('/messages', (req, res) => { res.json(messages); });
router.post('/messages', (req, res) => {
  messages.push({ sender: req.body.sender, text: req.body.text });
  res.json({ success: true });
});

router.post('/deposit', (req, res) => {
  const { email, plan, amount, txid } = req.body;
  depositRequests.push({ id: Date.now(), email, plan, amount: Number(amount), txid, status: 'Pending' });
  messages.push({ sender: 'client', text: `I submitted a deposit of $${amount} for ${plan}. TXID: ${txid}.` });
  res.json({ success: true });
});

router.get('/admin/deposits', (req, res) => { res.json(depositRequests); });

router.post('/admin/approve-deposit', (req, res) => {
  const { id } = req.body;
  depositRequests = depositRequests.filter(d => d.id !== id);
  res.json({ success: true });
});

module.exports = router;
