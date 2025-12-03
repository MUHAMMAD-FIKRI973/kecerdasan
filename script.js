let map;
let service;
let userLocation;
let selectedPlaceId; // Menyimpan ID tempat yang dipilih

function initMap() {
    // Inisialisasi peta kosong
    map = new google.maps.Map(document.getElementById('map'), {
        center: { lat: -6.2088, lng: 106.8456 }, // Default Jakarta
        zoom: 12
    });
}

document.getElementById('getLocationBtn').addEventListener('click', () => {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(showPosition, showError);
    } else {
        alert("Geolokasi tidak didukung oleh browser ini.");
    }
});

function showPosition(position) {
    userLocation = {
        lat: position.coords.latitude,
        lng: position.coords.longitude
    };
    
    // Update peta ke lokasi pengguna
    map.setCenter(userLocation);
    new google.maps.Marker({
        position: userLocation,
        map: map,
        title: 'Lokasi Anda'
    });
    
    // Dapatkan rekomendasi
    getRecommendations();
}

function showError(error) {
    alert("Error mendapatkan lokasi: " + error.message);
}

function getRecommendations() {
    const category = document.getElementById('category').value;
    const radius = document.getElementById('radius').value * 1000; // Konversi ke meter
    
    // Ambil data rekomendasi dari server
    fetch(`http://localhost:5000/api/recommendations?lat=${userLocation.lat}&lng=${userLocation.lng}&category=${category}&radius=${radius}`)
        .then(res => res.json())
        .then(data => displayRecommendations(data))
        .catch(error => alert("Terjadi kesalahan saat mengambil data rekomendasi: " + error));
}

function displayRecommendations(places) {
    const list = document.getElementById('placesList');
    list.innerHTML = '';
    
    places.forEach(place => {
        const li = document.createElement('li');
        const img = place.photos ? place.photos[0].getUrl({maxWidth: 100}) : 'https://via.placeholder.com/50';
        li.innerHTML = `
            <img src="${img}" alt="${place.name}">
            <div>
                <strong>${place.name}</strong><br>
                Rating: ${place.rating || 'N/A'}<br>
                Alamat: ${place.vicinity}
            </div>
            <button onclick="showReviewForm('${place.place_id}')">Tulis Ulasan</button>
        `;
        list.appendChild(li);
        
        // Tambah marker di peta
        new google.maps.Marker({
            position: place.geometry.location,
            map: map,
            title: place.name
        });
    });
}

// Menampilkan form ulasan
function showReviewForm(placeId) {
    selectedPlaceId = placeId; // Menyimpan ID tempat yang dipilih
    document.getElementById('reviewForm').style.display = 'block';
}

// Event listener untuk tombol kirim ulasan
document.getElementById('submitReview').addEventListener('click', () => {
    const review = document.getElementById('reviewText').value;
    
    // Mengirim ulasan ke server
    fetch('http://localhost:5000/api/review', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ placeId: selectedPlaceId, review })
    })
    .then(response => response.text())
    .then(message => {
        alert(message); // Menampilkan pesan setelah berhasil
        document.getElementById('reviewForm').style.display = 'none'; // Menyembunyikan form setelah ulasan dikirim
        document.getElementById('reviewText').value = ''; // Mengosongkan input ulasan
    })
    .catch(error => alert("Error mengirim ulasan: " + error));
});

// Inisialisasi peta saat load
window.onload = initMap;
