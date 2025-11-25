class Movie {
  constructor(id, title, year, genres, rating, watched) {
    this.id = id;
    this.title = title;
    this.year = year;
    this.genres = genres;
    this.rating = rating;
    this.watched = watched;
  }
}

class MovieLibrary {
  #movies = [];

  getMovies() {
    return this.#movies;
  }

  addMovie(movieObject) {
    const exists = this.#movies.some(movie => movie.id === movieObject.id);
    if (exists) return false;

    this.#movies.push(movieObject);
    return true;
  }

  removeMovieById(id) {
    const exists = this.#movies.some(movie => movie.id === id);
    if (!exists) return false;

    this.#movies = this.#movies.filter(movie => movie.id !== id);
    return true;
  }

  findMovieByTitle(title) {
    const found = this.#movies.find(
      movie => movie.title.toLowerCase() === title.toLowerCase()
    );
    return found || null;
  }

  getMoviesByGenre(genre) {
    const lower = genre.toLowerCase();

    return this.#movies.filter(movie =>
      movie.genres.some(g => g.toLowerCase() === lower)
    );
  }

  markAsWatched(id) {
    const movie = this.#movies.find(m => m.id === id);
    if (!movie) return false;

    movie.watched = true;
    return true;
  }

  updateRating(id, newRating) {
    if (newRating < 0 || newRating > 10) return false;

    const movie = this.#movies.find(m => m.id === id);
    if (!movie) return false;

    movie.rating = newRating;
    return true;
  }

  getStatistics() {
    const movies = this.#movies;
    const total = movies.length;

    if (total === 0) {
      return {
        totalMovies: 0,
        watchedCount: 0,
        unwatchedCount: 0,
        averageRating: 0,
        oldestYear: 0,
        newestYear: 0,
      };
    }

    const watchedCount = movies.filter(m => m.watched).length;
    const unwatchedCount = total - watchedCount;

    const ratings = movies
      .map(m => m.rating)
      .filter(r => typeof r === "number" && r > 0);

    const avgRating =
      ratings.length > 0
        ? ratings.reduce((sum, r) => sum + r, 0) / ratings.length
        : 0;

    const years = movies.map(m => m.year);

    return {
      totalMovies: total,
      watchedCount,
      unwatchedCount,
      averageRating: Number(avgRating.toFixed(2)),
      oldestYear: Math.min(...years),
      newestYear: Math.max(...years),
    };
  }
}

const movieLibrary = new MovieLibrary();


movieLibrary.addMovie(new Movie(1, "Blade Runner 2049", 2017, ["sci-fi", "neo-noir"], 9.2, true));
movieLibrary.addMovie(new Movie(2, "The Matrix", 1999, ["sci-fi", "action"], 9.0, false));
movieLibrary.addMovie(new Movie(3, "Inception", 2010, ["sci-fi", "thriller"], 8.8, false));
movieLibrary.addMovie(new Movie(4, "Interstellar", 2014, ["sci-fi", "adventure"], 9.5, true));
movieLibrary.addMovie(new Movie(5, "The Godfather", 1972, ["crime", "drama"], 9.7, true));


console.log("All statistics:", movieLibrary.getStatistics());

console.log("Sci-fi movies:", movieLibrary.getMoviesByGenre("sci-fi"));

console.log("Find by title:", movieLibrary.findMovieByTitle("blade runner 2049"));

console.log("Marking movie ID 2 as watched:", movieLibrary.markAsWatched(2));

console.log("Updating rating of ID 3 to 8.5:", movieLibrary.updateRating(3, 8.5));

console.log("Removing movie with ID 5:", movieLibrary.removeMovieById(5));

console.log("Updated stats:", movieLibrary.getStatistics());
