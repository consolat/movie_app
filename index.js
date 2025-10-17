const API_KEY = '1da59989e5dbe8424d269350234e6977'; // Replace with your actual API key
const BASE_URL = 'https://api.themoviedb.org/3';
const IMG_PATH = 'https://image.tmdb.org/t/p/w500';
const SEARCH_URL = `${BASE_URL}/search/movie?api_key=${API_KEY}&query=`;

//Get the main Element
const main = document.querySelector('.main');
const searchInput = document.getElementById('search');

async function fetchPopularMovies() {
  try {

    const response = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}`);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    console.log(data.results); 

    // This will log an array of popular movies
    // You can then process this data to display on your webpage
    showMovies(data.results);

  } catch (error) {
    console.error("Error fetching popular movies:", error);
  }
}

// Show movies on initial load
fetchPopularMovies();

// Fetch movies when user types
searchInput.addEventListener('keyup', (e) => {
  const searchTerm = e.target.value.trim();

  if (searchTerm) {
    getMovies(SEARCH_URL + searchTerm);

  } else {
    main.innerHTML = '';
    window.location.reload();
  }
});

async function getMovies(url) {
  try {
    //Fetch data via the url
    const res = await fetch(url);
    //
    const data = await res.json();
    //Show movies
    showMovies(data.results);
  } catch (err) {
    console.error('Error fetching movies:', err);
  }
}

function showMovies(movies) {
  main.innerHTML = '';

  movies.forEach(movie => {
    const { original_title, poster_path, overview, title, vote_average } = movie;
    //Create a div element and add a class of movie
    const movieEl = document.createElement('div');
    movieEl.classList.add('movie');

    //Set its inner HTML
    movieEl.innerHTML = `
      <img src="${poster_path ? IMG_PATH + poster_path : 'https://via.placeholder.com/200x300?text=No+Image'}" alt="${title}">
       <div class="movie-info">
            <h3>${title}</h3>
            <span class="green">${vote_average}</span>
      </div>          
      <div class="overview">
        <h3>${original_title}</h3>
        <p>${overview || 'No description available.'}</p>
      </div>
    `;

    main.appendChild(movieEl);
  });

}