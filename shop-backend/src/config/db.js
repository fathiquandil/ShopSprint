// const mongoose = require("mongoose")

// const connectDB = async ()=>{
//     try {
//         await mongoose.connect(process.env.MONGO_URI);

//     console.log("mongodb connected successfully")
//     } catch (error) {
//         console.log("mongodb connection failed" , error.message)
//         process.exit(1)
//     }
// };


// module.exports = connectDB;



const mongoose = require("mongoose");

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI, {
            dbName: "test",
            serverSelectionTimeoutMS: 10000
        });

        console.log("MongoDB connected successfully");
        console.log("Database:", mongoose.connection.name);

    } catch (error) {
        console.error("MongoDB connection failed:", error);
        throw error;
    }
};

module.exports = connectDB;
