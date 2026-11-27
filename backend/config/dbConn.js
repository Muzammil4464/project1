
const mongoose = require('mongoose');

const connectDB = async () => {
    const mongoUri = process.env.DB_URI || process.env.MONGODB_URI;

    if (!mongoUri) {
        throw new Error('DB_URI or MONGODB_URI environment variable is missing.');
    }

    try {
        await mongoose.connect(mongoUri, {
            serverSelectionTimeoutMS: 10000,
        });

        console.log('MongoDB Atlas connected successfully.');
    } catch (err) {
        console.error('MongoDB connection failed:', err.message);
        throw err;
    }
};

module.exports = connectDB;
