const express = require("express");
const path = require("path");
const { v4: uuidv4 } = require("uuid");
const methodOverride = require("method-override");

const app = express();
const PORT = process.env.PORT || 8080;

app.use(methodOverride("_method"));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")));

let posts = [
    { id:uuidv4(), username:"Devanshu Verma", content:" You are my cutie little hearts" },
    { id:uuidv4(), username:"Niketa", content:" my first friendhip jo itne time tak chal rahi hai" }, 
    { id:uuidv4(), username:"Garima ", content:" Yesss! She is my sister, but she is also my friend" }, 
    { id:uuidv4(), username:"Surbhi Pandey", content:" jiske bine hostel mei apnapan nahi lagta hai" },
    { id:uuidv4(), username:"seema jha ", content:" She was my first friend in college. And she is my Seems" }
];

app.get("/", (req, res) => {
  res.render("index",{posts});
});


// Show all posts
app.get("/posts", (req, res) => {
    res.render("index.ejs", { posts });
});

// New post form
app.get("/posts/new", (req, res) => {
    res.render("new.ejs");
});

// Create new post
app.post("/posts", (req, res) => {
    let { username, content } = req.body;
    let id = uuidv4();
    posts.push({ id, username, content });
    res.redirect("/posts");
});

// Show single post
app.get("/posts/:id", (req, res) => {
    let { id } = req.params;
    let post = posts.find((p) => id === p.id);
    res.render("show.ejs", { post });
});

// Update post
app.patch("/posts/:id", (req, res) => {
    let { id } = req.params;
    let post = posts.find((p) => id === p.id);
    let newContent = req.body.content;
    let newname = req.body.username;
    post.content = newContent;
    post.username = newname;
    res.redirect("/posts");
});

// Edit form
app.get("/posts/:id/edit", (req, res) => {
    let { id } = req.params;
    let post = posts.find((p) => id === p.id);
    res.render("edit.ejs", { post });
});

// Delete post
app.delete("/posts/:id", (req, res) => {
    let { id } = req.params;
    posts = posts.filter((p) => id !== p.id);
    res.redirect("/posts");
});

app.listen(PORT, () => {
    console.log(`✅ App is running on http://localhost:${PORT}`);
});





