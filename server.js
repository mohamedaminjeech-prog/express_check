//require express
const express = require("express");

//get instance from express
const app = express();
// set public folder as static
app.use(express.static("public"));

// create post
const PORT = 5000;
//create server

app.listen(PORT, (error) => {
  error
    ? console.log(error)
    : console.log(`server is running on http://localhost:${PORT}`);
});

const checkDate = require("./middlewares/checkDate");
app.use(checkDate);

app.get("/test", (req, res) => {
  res.send("welcome to express!!!");
});

app.set("view engine","pug")
app.set("views","./views")


app.get("/",(req,res)=>{
    res.render("home")
})


app.get("/contact", (req, res) => {
  res.render("contact");
});

app.get("/services", (req, res) => {
  res.render("services");
});
