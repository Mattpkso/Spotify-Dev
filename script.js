document.addEventListener('DOMContentLoaded', () => {

const artistsData = [
    { name: "Jorge e Mateus", image: './img/artista-jorge-mateus.jpg' },
    { name: "Luan Santana", image: './img/artista-luan-santana.jpg' },
    { name: "Gustavo Lima", image: './img/artista-gustavo-limma.jpg' },
    { name: "Mateus e Kauan", image: './img/artista-mateus-kauan.jpg' },
    { name: "Zé Neto e Cristiano", image: './img/artista-ze-neto.jpg' },
    { name: "Sabrina Carpenter", image: './img/artista-sabrina.jpg'},
    { name: "Henrique e Juliano", image: './img/artista-henrique-juliano.jpg' }
];

const albumsData = [
    { name: 'White Noise', artist: 'Sleepy John', image: './img/album-white-noise.jpg' },
    { name: "Vida Loka", artist: 'Racionais', image: './img/album-vida-loka.jpg' },
    { name: "BEAUTIFUL CHAOS", artist: 'Katseye', image: './img/album-katseye.jpg' },
    { name: "HIT ME HARD AND SOFT", artist: 'Billie Eilish', image: './img/album-hit-me.jpg' },
    { name: "Escandalo Intímo", artist: 'Luísa Sonza', image: './img/album-escandalo.jpg' },
    { name: "Man's Best Friend", artist: 'Sabrina Carpenter', image: './img/album-sabrina.jpg'},
    { name: "CAJU", artist: 'Liniker', image: './img/album-caju (1).jpg' }
];

const artistGrid = document.querySelector('.artist-grid');
const albumGrid = document.querySelector('.album-grid');

artistsData.forEach(artist => {
    const artistCard = document.createElement('div');
    artistCard.classList.add('artist-card');

    artistCard.innerHTML = `
        <img src="${artist.image}" alt="${artist.name}">
        <div>
            <h3>${artist.name}</h3>
            <p>Artista</p>
        </div>
    `;
    artistGrid.appendChild(artistCard);
    });

albumsData.forEach(album => {
    const albumCard = document.createElement('div');
    albumCard.classList.add('album-card');

    albumCard.innerHTML = `
        <img src="${album.image}" alt="${album.name}">
        <div>
            <h3>${album.name}</h3>
            <p>${album.artist}</p>
        </div>
    `;
    albumGrid.appendChild(albumCard);
});
});