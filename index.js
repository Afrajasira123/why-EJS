import express from "express";
import { dirname } from "path";
import { fileURLToPath } from "url";
import ejs from "ejs";
const _dirname = dirname(fileURLToPath(import.meta.url));

const app = express();
const port = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.sendFile(_dirname + "/public/index.html");
});

app.post("/submit", (req, res) => {
  const name = req.body.name;
  const contact = req.body.contact;
  res.render("info.ejs", { A: name, B: contact });
});
app.listen(port, () => {
  console.log(`Listening to ${port}`);
});
