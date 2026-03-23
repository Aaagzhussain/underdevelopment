const mongoose = require("mongoose");
const Listing = require("../models/listing");
const { data } = require("./data"); // tera wala file

mongoose.connect("mongodb://127.0.0.1:27017/project")
.then(() => console.log("DB Connected"))
.catch(err => console.log(err));

const initDB = async () => {
  await Listing.deleteMany({}); // purana data delete
  await Listing.insertMany(data); // new data insert
  console.log("Data inserted successfully");
};

initDB();