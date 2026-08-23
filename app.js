const express = require('express');
const authRoutes = require('./routes/authRoutes');
const morgan = require('morgan');
const mongoose = require('mongoose');
const { requireAuth,checkUser } = require('./middleware/authMiddleware');
const cookieParser = require('cookie-parser');
require('dotenv').config();



const app = express();


// Middleware to parse JSON requests
app.use(express.json());

//Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then((result) => {
    app.listen(process.env.PORT);
  })
    .catch((err) => {
    console.log(err);
    });

// Middleware to log HTTP requests
app.use(morgan('dev'));

//Middleware to serve static files from the 'public' directory
app.use(express.static('public'));

//set the view engine 
app.set('view engine', 'ejs');

app.use(cookieParser());

app.use(checkUser);

// Routes
app.get('/', (req, res) => res.render('home'));
app.get('/smoothies', requireAuth, (req, res) => res.render('smoothies'));
app.use(authRoutes);



