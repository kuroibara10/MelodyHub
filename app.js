// app.js
const express = require("express");
const app = express();
app.use(express.static("public"));

// Listen on 0.0.0.0 and port 8080 (important for docode)
const PORT = 8080;
const HOST = "0.0.0.0";

// Frank Sinatra data
const songs = [
  "My Way",
  "Fly Me to the Moon",
  "New York, New York",
  "Strangers in the Night",
  "That's Life",
  "Come Fly With Me",
  "I've Got You Under My Skin",
  "The Way You Look Tonight",
  "Luck Be a Lady",
  "Summer Wind",
  "Love and Marriage",
  "The Lady is a Tramp",
  "Night and Day",
  "All the Way",
  "You Make Me Feel So Young",
  "It Was a Very Good Year",
  "I Get a Kick Out of You",
  "Witchcraft",
  "Something Stupid",
  "High Hopes",
];

// Part I: random song
app.get("/random_song", (req, res) => {
  const randomSong = songs[Math.floor(Math.random() * songs.length)];
  res.status(200).send(randomSong);
});

// Part II: more routes
app.get("/birth_date", (req, res) => {
  res.status(200).send("December 12, 1915");
});

app.get("/birth_city", (req, res) => {
  res.status(200).send("Hoboken, New Jersey, U.S.");
});

app.get("/wives", (req, res) => {
  const wives = ["Nancy Barbato", "Ava Gardner", "Mia Farrow", "Barbara Marx"];
  res.status(200).send(wives.join(", "));
});

app.get("/picture", (req, res) => {
  res.redirect(
    "https://en.wikipedia.org/wiki/Frank_Sinatra#/media/File:Frank_Sinatra2,_Pal_Joey.jpg"
  );
});

// Part III: public and protected
app.get("/public", (req, res) => {
  res.status(200).send("Everybody can see this page");
});

app.get("/protected", (req, res) => {
  const auth = req.headers.authorization;

  if (!auth) {
    res.set("WWW-Authenticate", 'Basic realm="Restricted Area"');
    return res.status(401).send("Not authorized");
  }

  // Decode base64 credentials
  const credentials = Buffer.from(auth.split(" ")[1], "base64").toString();
  const [username, password] = credentials.split(":");

  if (username === "admin" && password === "admin") {
    res.status(200).send("Welcome, authenticated client");
  } else {
    res.set("WWW-Authenticate", 'Basic realm="Restricted Area"');
    res.status(401).send("Not authorized");
  }
});

// عرض كل الأغاني
app.get("/songs", (req, res) => {
  res.status(200).json(songs);
});

// إضافة أغنية جديدة
app.post("/songs", express.json(), (req, res) => {
  const { title } = req.body;
  if (!title) return res.status(400).send("Song title is required");
  songs.push(title);
  res.status(201).json({ message: "Song added", songs });
});

// تعديل أغنية حسب الفهرس
app.put("/songs/:index", express.json(), (req, res) => {
  const idx = parseInt(req.params.index);
  const { title } = req.body;
  if (!songs[idx]) return res.status(404).send("Song not found");
  songs[idx] = title;
  res.status(200).json({ message: "Song updated", songs });
});

// حذف أغنية حسب الفهرس
app.delete("/songs/:index", (req, res) => {
  const idx = parseInt(req.params.index);
  if (!songs[idx]) return res.status(404).send("Song not found");
  songs.splice(idx, 1);
  res.status(200).json({ message: "Song deleted", songs });
});

// Start server
app.listen(PORT, HOST, () => {
  console.log(`Server running on http://${HOST}:${PORT}`);
});