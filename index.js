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
    {
        id: uuidv4(),
        username: "apnacollege",
        content: "I love coding!"
    },
    {
        id: uuidv4(),
        username: "archi singh",
        content: "Node.js is fun!"
    } 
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
    let newContent = req.body.content;
    let post = posts.find((p) => id === p.id);
    post.content = newContent;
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





/*const path = require("path"); 
const app = express();
const PORT = process.env.PORT || 8080;
import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { v4 as uuidv4 } from "uuid";

import methodOverride from "method-override";
const { v4: uuidv4 } = require('uuid');
uuidv4()

app.use(methodOverride("_method"));
app.use(express.urlencoded({extended:true}));
app.use(express.json());

app.set("view engine", "ejs");
app.set("views",path.join(__dirname,"views"));

app.use(express.static(path.join(__dirname,"public")));

let posts= [ 
   /* {
        id: uuidv4(),
        username : " apnacollege",
        content : " i love coding!"
    },
     {
        id: uuidv4(),
        username : " archi singh",
        content : " i love coding!"
    },
     {
        id: uuidv4(),
        username : " garima singh",
        content : " i love coding!"
  },

]

app.get( "/posts", (req,res) =>{
    res.render("index.ejs" , {posts}) ;
});


app.get( "/posts/new", (req,res) =>{
    res.render("new.ejs") ;
});

app.post("/posts",(req,res)=>{
    let {username , content} = req.body;
    let id= uuidv4();
    posts.push({id, username, content});
    
    res.redirect("/posts");
});

app.get("/posts/:id" , ( req, res) =>{
    let { id } = req.params;
    console.log("id");
    let post= posts.find((p) => id ===p.id);
    res.render("show.ejs",{post})
});

app.patch("/posts/:id" , ( req, res) =>{
    let { id } = req.params;
    let newContent= req.body.content;
    let post=posts.find((p) => id===p.id);
    post.content=newContent;
    console.log(post);
    res.redirect("/posts")

});

app.get("/posts/:id/edit" , (req,res) =>{
    let { id } = req.params;
    let post= posts.find((p) => id ===p.id);
    res.render("edit.ejs",{post })

})

app.delete("/posts/:id" , (req,res) =>{
    
    let { id } = req.params;
    posts= posts.filter((p) => id !==p.id);
    res.redirect("/posts")

})

function saveData(){
    localStorage.setItem("data", maincontainer.index.js);
}

app.listen(port, ()=>{
    console.log("app is running");
}); */