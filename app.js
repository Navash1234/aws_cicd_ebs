const express = require('express');
const app = express();

const PORT = process.env.PORT || 8080;

app.use(express.json());
app.use(express.static(__dirname));

app.post('/contact', (req, res) => {
  const { name, message } = req.body;

  console.log("User:", name);
  console.log("Message:", message);

  res.json({ reply: "Message received ✅" });
});

app.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
});