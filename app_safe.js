const express = require("express");
const cookieParser = require("cookie-parser");
const csrf = require("csurf");

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.set("view engine", "ejs");

const PORT = process.env.PORT || 3000;

const csrfProtection = csrf({ cookie: true });

let user = {
  id: 1,
  email: "user@example.com",
};

app.get("/", csrfProtection, (req, res) => {
  res.render("profile_safe", {
    email: user.email,
    csrfToken: req.csrfToken(),
  });
});

app.post("/update-email", csrfProtection, (req, res) => {
  user.email = String(req.body.email || "");
  res.redirect("/");
});

app.use((err, req, res, next) => {
  if (err && err.code === "EBADCSRFTOKEN") {
    return res.status(403).send("Недействительный CSRF-токен");
  }
  next(err);
});

app.listen(PORT, () => {
  console.log(`Сервер запущен на http://localhost:${PORT}`);
});