const BREEDS_URL = 'https://api.thecatapi.com/v1/breeds';
const IMAGE_URL = 'https://api.thecatapi.com/v1/images/search?breed_ids=';

let breeds = [];
let currentIndex = 0;

function getCatBreeds() {
  return fetch(BREEDS_URL)
    .then(response => response.json())
    .catch(error => {
      console.error('Error al obtener razas:', error);
      return [];
    });
}

function getCatImageByBreed(breedId) {
  return fetch(IMAGE_URL + breedId)
    .then(response => response.json())
    .then(data => (data[0] ? data[0].url : null))
    .catch(error => {
      console.error('Error al obtener imagen de la raza ' + breedId, error);
      return null;
    });
}

function renderCard(index) {
    const container = document.getElementById('cat-card');
    container.innerHTML = '<p>Cargando...</p>';

    const breed = breeds[index];

    getCatImageByBreed(breed.id).then(imageUrl => {
        container.innerHTML = `
            <h2>${breed.name}</h2>
            <div class="divider"></div>
            ${imageUrl ? `<img src="${imageUrl}" alt="${breed.name}">` : '<p>Imagen no disponible</p>'}
            <p class="info-line"><strong>Temperamento:</strong> ${breed.temperament}</p>
            <p class="info-line"><strong>Peso:</strong> ${breed.weight.metric} kg</p>
            <p class="info-line"><strong>Origen:</strong> ${breed.origin}</p>
        `;

        const nextBtn = document.getElementById('nextBtn');
        nextBtn.disabled = index === breeds.length - 1;
    });
}


document.addEventListener('DOMContentLoaded', function () {
  getCatBreeds().then(data => {
    breeds = data.slice(0, 20); 
    renderCard(currentIndex);
  });

  document.getElementById('nextBtn').addEventListener('click', function () {
    if (currentIndex < breeds.length - 1) {
      currentIndex++;
      renderCard(currentIndex);
    }
  });
});