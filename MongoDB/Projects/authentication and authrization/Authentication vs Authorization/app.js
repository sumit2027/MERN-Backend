const express = require("express");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const cookieParser = require("cookie-parser");
const userModel = require("./models/user");
const path = require("path");
const app = express();

app.set("view engine", "ejs");
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));
app.use(cookieParser());

app.get("/", (req, res) => {
  res.render("index");
});

app.post("/create", (req, res) => {
  let { username, email, password, age } = req.body;
  bcrypt.genSalt(10, (err, salt) => {
    bcrypt.hash(password, salt, async (err, hash) => {
      // console.log(hash);
      let createdUser = await userModel.create({
        username,
        email,
        password:hash,
        age,
      });

      let token = jwt.sign({email},"meeeeee");
      res.cookie("token",token);
      res.send(createdUser);
    });
  });
});

app.post('/login',async(req,res) => {
    let user = await userModel.findOne({email: req.body.email});
    console.log(user);
    if(!user) return res.send("something went wrong");
    // console.log(user.password, req.body.password);
    
    bcrypt.compare(req.body.password, user.password,(err,result) => {
    if(result){
      let token = jwt.sign({email: user.email},"meeeeee");
      res.cookie("token",token);
      res.send('✅ Yas you can login Now');
    }
    else
        res.send("something went wrong");
    })
})

app.get('/login', (req,res) => {
    res.render("login")
});

app.get('/logout',(req,res) => {
    res.cookie("token","");
    res.redirect('/');
})

app.listen(3000, () => {
  console.log("Its running...");
});





// console.logincluejavasc;
