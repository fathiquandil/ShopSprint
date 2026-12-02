
const mongoose = require("mongoose");

let connectionPromise = null;

const connectDB = async () => {
    if (mongoose.connection.readyState === 1) {
        return mongoose.connection;
    }

    if (!connectionPromise) {
        connectionPromise = mongoose.connect(process.env.MONGO_URI, {
            dbName: "test",
            serverSelectionTimeoutMS: 10000
        })
        .then(() => {
            console.log("MongoDB connected successfully");
            console.log("Database:", mongoose.connection.name);

            return mongoose.connection;
        })
        .catch((error) => {
            connectionPromise = null;
            console.error("MongoDB connection failed:", error);
            throw error;
        });
    }

    return connectionPromise;
};

module.exports = connectDB;
