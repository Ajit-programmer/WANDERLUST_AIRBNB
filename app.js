const express = require("express");
const app = express();
const mongoose = require("mongoose");
const Listing = require("./models/listing.js"); 
const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";
const path = require("path");
app.use(express.urlencoded({extended : true}));
const methodOverride = require("method-override")

app.use(methodOverride("_method"));
app.set("view engine" , "ejs");
app.set("views" , path.join(__dirname , "views"));
async function main() {
    await mongoose.connect(MONGO_URL);
}
main().then(() => {
    console.log("connected to DB");
}) .catch (err => {
    console.log(err);
})





app.listen(8080 , () => {
    console.log("server is listening to port 8080");
})

//root
app.get("/" , (req,res) => {
    res.send("home page");
})

//test listing work
// app.get("/test" , async (req,res) => {
//   let samplelisting = new Listing({
//     title : "My new Villa",
//     description : "By the beach",
//     price : 2000,
//     location : "Mumbai , Maharastra",
//     country: "India",
//   });
//   await samplelisting.save();
//   console.log("sample was saved");
//   res.send("successfull listing saved")
// });

// Index Route
app.get("/listing" , async (req,res) => {
   let allListing = await Listing.find({});
   res.render("listings/index.ejs" , {allListing});
})


// update 1) new route /listing/new  2) update to /listing
app.get("/listing/new" , (req,res) => {
    res.render("listings/new.ejs");
})

app.post ("/listing" , async (req,res) => {
    const newListing = new Listing(req.body.listing);
    await newListing.save();
    res.redirect("/listing");
});


// Read , Show Route
app.get("/listing/:id" , async (req,res)=> {
    let {id} = req.params;
    const listing  = await Listing.findById(id);
    res.render ("listings/show.ejs" , {listing});
});


//edit=> form then update => update that and redirect to /listing
app.get("/listing/:id/edit" ,async (req,res) => {
     let {id} = req.params;
    const listing  = await Listing.findById(id);
    res.render("listings/edit.ejs" , {listing});
})
//update route
app.put("/listing/:id" ,  async (req,res) => {
     let {id} = req.params;
     await Listing.findByIdAndUpdate(id, { ...req.body.listing});
     res.redirect("/listing");
});

//delete
app.delete("/listing/:id" , async (req,res)=> {
    let {id} = req.params;
    let deletedListing =await Listing.findByIdAndDelete(id);
    res.redirect("/listing");
})












































































