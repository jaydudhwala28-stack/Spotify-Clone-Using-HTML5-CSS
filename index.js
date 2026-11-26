// const mongoose = require('mongoose');

// // // let url = "https://localhost:8080/users"
// // mongoose.connect('mongodb://127.0.0.1:27017/college');

// main().
//     then(() => {
//         console.log("Connected to MongoDB");
//     })
//     .catch((err) =>
//         console.error(err));

// async function main() {
//     await mongoose.connect('mongodb://127.0.0.1:27017/test');

//     // use `await mongoose.connect('mongodb://user:password@127.0.0.1:27017/test');` if your database has auth enabled
// }

// const userschema = new mongoose.Schema({
//     name: String,
//     email: String,
//     age: Number,
//     address: String

// });  //Schema Creation in Mongoose.


// const user = mongoose.model("user", userschema); //Model in Object Data Model.
// // const Employee = mongoose.model("employee", userschema);

// const user1 = new user({
//     name: "John Doe",
//     email: "john@example.com",
//     age: 30,
//     address: "123 Main St"
// });

const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = request("path");

app.use("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

main()
    .then(() => {
        console.log("Connected to MongoDB");
    })
    .catch((err) => console.log(err));

async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
}

app.get("/", (req, res) => {
    res.send("Res is working");
});

app.listen(8080, () => {
    console.log("Server is listening on port 8080");

});