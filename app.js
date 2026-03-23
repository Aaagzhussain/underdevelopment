const express = require("express");
const mongoose = require("mongoose");
let ejs = require('ejs');
const Listing = require("./models/listing");

const app = express();

app.set("view engine", "ejs");
app.use(express.urlencoded({extended:true}));

// 🔗 MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/project")
.then(() => {
    console.log("MongoDB Connected");
})
.catch((err) => {
    console.log(err);
});







app.get("/listings", async(req,res) => {
    const allListings = await Listing.find({});
    res.render("listings/index.ejs", {allListings});
})

app.get("/listings/new", (req,res) => {
    res.render("listings/new");
})

app.post("/listings", async(req,res) => {
    const newListing = new Listing(req.body);
    await newListing.save();
    res.redirect("/listings");
})

app.get("/listings/:id/edit", async(req,res) => {
    const listing = await Listing.findById(req.params.id);
    res.render("Listings/edit", {listing});
})


app.post("/listings/:id", async(req,res) => {
    await Listing.findByIdAndUpdate(req.params.id, req.body);
    res.redirect("/listings");
})
;
app.post("/listings/:id/delete", async(req,res) => {
    await Listing.findByIdAndDelete(req.params.id);
    res.redirect("/listings")
});

// route
app.get("/", (req,res)=> {
    res.send("Hi, I am aagaz");
});







// server
app.listen(8080, () => {
    console.log("Server is listening to port 8080");
});