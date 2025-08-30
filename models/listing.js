const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const listingSchema = new Schema ({
    title:  {
        type : String,
        required : true,
    },
    description : String,
//     image : {
//     type : String ,
//     default :  "C:\\Users\\ajitg\\Downloads\\sumit-sourav-eSRtxPd9q1c-unsplash.jpg" ,
// set: (v) => v === "" ? "C:\\Users\\ajitg\\Downloads\\sumit-sourav-eSRtxPd9q1c-unsplash.jpg" : v
//     } ,
image: {
    filename: String,
    url: String,
  },
    price : Number ,
    location : String,
    country : String ,
});

const Listing = mongoose.model("Listing" , listingSchema);
module.exports = Listing;

