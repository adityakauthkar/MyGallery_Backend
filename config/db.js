const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        const con = await mongoose.connect(process.env.MONGO_URI);
        console.log(`cloud is connected to ${con.connection.host}`.blue); 

    } catch(error){
         console.log(`Error:${error.message}`.red);
         process.exit(1);
    }
}


module.exports = connectDB; 