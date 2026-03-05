const express = require("express");
const cookieParser = require("cookie-parser");

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.set("view engine", "ejs");

const PORT = process.env.PORT || 3000;

let user = {
  id: 1,
  email: "user@example.com",
};

app.get("/", (req, res) => {
  res.render("profile_vuln", { email: user.email });
});

app.post("/update-email", (req, res) => {
  user.email = String(req.body.email || "");
  res.redirect("/");
});

app.listen(PORT, () => {
  console.log(`Сервер запущен на http://localhost:${PORT}`);
});