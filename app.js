const express = require("express");
const bodyparser = require("body-parser");
const path = require("path");
const app = express();
const mongoose = require('mongoose');
mongoose.connect('mongodb://localhost/PortfolioReviews', {useNewUrlParser: true});
const port = 8000;

app.use('/static', express.static('static'))
app.use(express.urlencoded())


app.set('view engine', 'pug')
app.set('views', path.join(__dirname, 'views'))

// ENDPOINTS
app.get('/', (req, res)=>{
    const params = {}
    res.status(200).render('index.pug');
})

app.get('/views/index.pug', (req, res)=>{
    const params = {}
    res.status(200).render('index.pug');
})

app.get('/views/about.pug', (req, res)=>{
    const params = {}
    res.status(200).render('about.pug');
})

app.get('/views/contact.pug', (req, res)=>{
    const params = {}
    res.status(200).render('contact.pug');
})

app.get('/views/project.pug', (req, res)=>{
    const params = {}
    res.status(200).render('project.pug');
})

app.get('/views/review.pug', (req, res)=>{
    const params = {}
    res.status(200).render('review.pug');
})


app.listen(port, ()=>{
    console.log(`The applcation started successfully on port ${port}`);
})

const formSchema = new mongoose.Schema({
    name: String,
    number: String,
    email: String,
    rating: Number,
    review: String,
  });

  const Contact = mongoose.model('Reviews', formSchema);

  app.post(`/`, (req, res)=>{
    var myData = new Contact(req.body);
    myData.save().then(()=>{
        res.status(200).send('<script>alert("Your review has been saved. Thank You!"); window.location.href = "/";</script>');
    }).catch(()=>{
        res.status(400).send('<script>alert("Form submission failed!"); window.location.href = "/";</script>');
});}
)