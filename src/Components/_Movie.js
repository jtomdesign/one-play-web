import React from "react";

const Movie = ({ movie, handleSelectedMovie }) => {
  return (
    <li
      className="movie"
      onClick={() => handleSelectedMovie(movie.id, movie.title)}
    >
      <div className="poster">
        <img
          src={
            movie.poster_path
              ? `https://image.tmdb.org/t/p/original${movie.poster_path}`
              : "/default.webp"
          }
          alt=""
          className="poster"
        />
        <div className="rating">{movie.vote_average.toFixed(1)}⭐️</div>
      </div>
      <div className="movie-info">
        <h3 className="movie-title">{movie.title}</h3>
        <p className="movie-year">
          {new Date(movie.release_date).getFullYear()}
        </p>
      </div>
    </li>
  );
};

export default Movie;
