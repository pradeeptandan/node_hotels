const express = require("express");
const app = express();
const db = require('./db');

const bodyParser = require('body-parser');
app.use(bodyParser.json());

const person = require('./models/person');
const MenuItem = require('./models/MenuItem');
app.get("/", function (req, res) {
  res.send("welcome to my hotel... how i can i help you?");
});



app.post('/menu', async (req, res) =>{
  try{
    const data = req.body
    const newMenu = new MenuItem(data);
    const response = await newMenu.save();
    console.log('data saved');
    res.status(300).json(response);
  }
   
  catch(err){
    console.log(err);
    res.status(500).json({error:'internal server error'});
 
  }
})

app.get('/menu', async (req, res) =>{ 
  try{
    const data = await MenuItem.find();
    console.log('data display');
    res.status(200).json(data);
  }catch(err){
    console.log(err);
  res.status(500).json({error: 'internal server error'});
  }
  }

)

//import the router files

const personRoutes = require('./route/personRoutes');
const menuItemRoutes = require('./route/menuItemRoutes');



app.use('/person', personRoutes);
app.use('/menu', menuItemRoutes);
app.listen(3000, () => {
  console.log("listening on port 3000");
});
