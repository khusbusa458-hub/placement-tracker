const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

const uri = process.env.MONGODB_URI;

if (!uri) {
    console.error("FAILED! MONGODB_URI is missing in backend/.env");
    process.exit(1);
}

console.log("Attempting to connect to MongoDB...");
mongoose.connect(uri, {
    serverSelectionTimeoutMS: 5000
}).then(() => {
    console.log("SUCCESS! Connected to MongoDB.");
    process.exit(0);
}).catch(err => {
    console.error("FAILED! Error:", err.message);
    process.exit(1);
});
