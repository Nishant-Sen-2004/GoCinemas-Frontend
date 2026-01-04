let movies = [];

// DOM elements
const movieGrid = document.getElementById("movieGrid");
const searchInput = document.getElementById("searchInput");
const genreFilter = document.getElementById("genreFilter");
const ratingFilter = document.getElementById("ratingFilter");
const timeFilter = document.getElementById("timeFilter");

/* ================= FETCH MOVIES ================= */
fetchMoviesFromApi()
  .then(apiMovies => {
    movies = apiMovies;
    renderMovies(movies);
  })
  .catch(err => {
    console.error(err);
    movieGrid.innerHTML = "<p>Failed to load movies</p>";
  });

/* ================= RENDER ================= */
function renderMovies(list) {
  movieGrid.innerHTML = "";

  if (list.length === 0) {
    movieGrid.innerHTML = "<p>No movies found.</p>";
    return;
  }

  list.forEach((movie, index) => {
    movieGrid.innerHTML += `
      <div class="movie-card" onclick="showMovieDetail(${index})">
        <img src="${movie.img}" />
        <div class="movie-info">
          <h3>${movie.title}</h3>
          <p>${movie.desc}</p>
          <div class="rating">⭐ ${movie.rating}</div>
          <div class="showtimes">
            ${movie.times.map(t => `<span>${t}</span>`).join("")}
          </div>
        </div>
      </div>`;
  });
}

/* ================= FILTER ================= */
function convertTo24(timeString) {
  const [time, mer] = timeString.split(" ");
  let [hrs] = time.split(":").map(Number);
  if (mer === "PM" && hrs !== 12) hrs += 12;
  if (mer === "AM" && hrs === 12) hrs = 0;
  return hrs;
}

function filterMovies() {
  const keyword = searchInput.value.toLowerCase().trim();
  const genre = genreFilter.value;
  const rating = ratingFilter.value;
  const time = timeFilter.value;

  const filtered = movies.filter(movie => {
    const matchKeyword =
      movie.title.toLowerCase().includes(keyword) ||
      movie.desc.toLowerCase().includes(keyword);

    const matchGenre = genre === "" || movie.genre === genre;
    const matchRating = rating === "" || movie.rating >= rating;

    let matchTime = true;
    if (time !== "") {
      matchTime = movie.times.some(t => {
        const hour = convertTo24(t);
        if (time === "morning") return hour >= 6 && hour < 12;
        if (time === "afternoon") return hour >= 12 && hour < 17;
        if (time === "evening") return hour >= 17;
      });
    }

    return matchKeyword && matchGenre && matchRating && matchTime;
  });

  renderMovies(filtered);
}

/* ================= EVENTS ================= */
searchInput.addEventListener("input", filterMovies);
genreFilter.addEventListener("change", filterMovies);
ratingFilter.addEventListener("change", filterMovies);
timeFilter.addEventListener("change", filterMovies);

/* ================= DETAILS ================= */
function showMovieDetail(index) {
  localStorage.setItem("selectedMovie", JSON.stringify(movies[index]));
  window.location.href = "/movieDetail.html";
}
