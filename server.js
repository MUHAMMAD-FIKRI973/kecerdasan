const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// Koneksi MongoDB (ganti dengan URI Anda, e.g., MongoDB Atlas)
mongoose.connect(process.env.MONGO_URI);

// Schema untuk User dan Place
const userSchema = new mongoose.Schema({ name: String, preferences: [String] });
const placeSchema = new mongoose.Schema({ name: String, location: Object, category: String, reviews: [Object] });

const User = mongoose.model('User', userSchema);
const Place = mongoose.model('Place', placeSchema);

// API untuk mendapatkan rekomendasi (integrasi Google Places)
app.get('/api/recommendations', async (req, res) => {
    const { lat, lng, category, radius } = req.query;
    // Gunakan Google Places API di sini (mirip kode frontend)
    // Untuk sederhana, kembalikan data dummy atau query MongoDB
    const places = await Place.find({ category });
    res.json(places);
});

// API untuk ulasan
app.post('/api/review', async (req, res) => {
    const { placeId, review } = req.body;
    await Place.findByIdAndUpdate(placeId, { $push: { reviews: review } });
    res.send('Review added');
});

app.listen(5000, () => console.log('Server running on port 5000'));
