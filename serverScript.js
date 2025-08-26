const express = require("express");
const fetch = require("node-fetch");
const app = express();
const PORT = process.env.PORT || 3000;

// Allow Roblox (CORS not needed for HttpService, but good for testing in browser)
app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  next();
});

// Route to get a player's gamepasses
app.get("/gamepasses/:userId", async (req, res) => {
  const userId = req.params.userId;

  try {
    // Roblox endpoint
    const url = `https://games.roblox.com/v1/users/${userId}/game-passes?limit=10&sortOrder=Asc`;
    const response = await fetch(url);
    const data = await response.json();

    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch gamepasses" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
