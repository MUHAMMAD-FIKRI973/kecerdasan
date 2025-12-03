const tf = require('@tensorflow/tfjs');

// Model sederhana: Rekomendasikan berdasarkan preferensi pengguna
async function recommendPlaces(userPrefs, allPlaces) {
    // Dummy logic: Filter berdasarkan kategori
    return allPlaces.filter(place => userPrefs.includes(place.category));
}

module.exports = { recommendPlaces };