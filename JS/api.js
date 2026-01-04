// api.js
const BASE_URL = "http://192.168.1.35:8080";

function fetchMoviesFromApi() {
  return axios.get(`${BASE_URL}/movies`)
    .then(res => {
      // MAP backend response to UI structure
      return res.data.map(movie => ({
        id: movie.id,
        title: movie.movieName,
        desc: movie.description,
        rating: movie.rating, 
        img: `${BASE_URL}/images/${movie.picture}`, // adjust if needed
        price: movie.price,
        duration: movie.movieDuration,
        genre: "Sci-Fi", // backend doesn't send genre
        times: ["10:00 AM", "1:00 PM", "6:00 PM"] // dummy showtimes
      }));
    });
}



