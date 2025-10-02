const express = require('express');
const morgan = require('morgan');
const connectDB = require('./config/db');
const cors  = require('cors');
// const formData = require('express-form-data');
require('dotenv/config');
require('colors');

connectDB();

const uploadImageRoute = require('./routes/uploadRoute');


const app = express();

if (process.env.NODE_ENV === 'development') {
    app.use(morgan('dev'));
}


app.use(express.json());
app.use(express.urlencoded({ extended: false }));
// app.use(formData.parse());                                                               
app.use(cors());

app.use('/api/image' ,uploadImageRoute );   







const PORT = process.env.PORT || 4000;



app.listen(
    PORT, '0.0.0.0',
    console.log(`Server is connected ${process.env.NODE_ENV} mode on port ${PORT}`.yellow)
);


