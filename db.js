const mongoose = require('mongoose');

// define the MongoDB connection URL 
const mongoURL = 'mongodb://localhost:27017/hotels';

// set up MongoDB connection
mongoose.connect(mongoURL);

const db = mongoose.connection;

// event listeners
db.on('connected', () => {
    console.log('Connected to MongoDB server');
});

db.on('error', (err) => {
    console.error('MongoDB connection error:', err);
});

db.on('disconnected', () => {
    console.log('MongoDB disconnected');
});

// export the database connection
module.exports = db;



