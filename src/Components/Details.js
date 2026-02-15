import React from "react";

const Details = ({ movie }) => {
  return (
    <div className="details">
      <h3 className="movie-title">{movie?.title}</h3>
      <div className="infos">
        <span className="year">
          {new Date(movie?.release_date).getFullYear()}
        </span>
        <span className="duration">
          {Math.floor(movie?.runtime / 60)}h {movie?.runtime % 60}m
        </span>
      </div>
    </div>
  );
};

export default Details;
