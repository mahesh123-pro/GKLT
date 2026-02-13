const mongoose = require('mongoose');
const dotenv = require('dotenv');
const connectDB = require('../config/db');

// Load environment variables
dotenv.config();

const clearDb = async () => {
    try {
        await connectDB();

        console.log('Clearing database...');
        // Drop the entire database
        await mongoose.connection.dropDatabase();
        console.log('Database cleared successfully.');

        process.exit(0);
    } catch (err) {
        console.error('Error clearing database:', err);
        process.exit(1);
    }
};

clearDb();
