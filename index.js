import bodyParser from "body-parser";
import express from "express";
import pg from "pg";

const db = new pg.Client({
  user: "postgres",
  password: "nader123",
  port: 5432,
  host: "localhost",
  database: "book",
});
db.connect();
const app = express();
let port = 3000;
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));
//fix the date
let books = [
  {
    id: 1,
    title: "Rich Dad Poor Dad",
    notes: "This was pure knowledge",
    rating: 4,
    date: "2025-4-2",
  },
  {
    id: 1,
    title: "POWER",
    notes: "helped me personally",
    rating: 5,
    date: "2025-1-2",
  },
];

app.get("/", async (req, res) => {
  try {
    //empty table till now
    // let result = await db.query("SELECT * FROM book");
    // books = result.rows;
  } catch (error) {
    console.log(`Error occured ${error}`);
  }
  res.render("index.ejs", { books: books });
});

app.get("/delete", async (req, res) => {
  const id = req.body.bookId;
  db.query("DELETE FROM book WHERE id=$1", [id]);
  res.redirect("/");
});
app.patch("/edit", (req, res) => {
  //must use the update set query
});
app.post("/add", (req, res) => {
  const title = req.body.title;
  const date = req.body.date;
  const rating = req.body.rating;
  const notes = req.body.notes;
  db.query(
    "INSERT INTO book (title , notes , rating , date) VALUES ($1 , $2 , $3 , $4)",
    [title, notes, rating, date]
  );
  res.redirect("/");
});

app.get("/sortRating", (req, res) => {
  db.query("SELECT * FROM book ORDER BY rating DESC");
  res.redirect("/");
});
app.get("/sortDate", (req, res) => {
  db.query("SELECT * FROM book ORDER BY date DESC");
});

app.listen(port, console.log(`Server is running on port ${port}`));
