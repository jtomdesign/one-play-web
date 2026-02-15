import React from "react";

const Genres = ({ movie }) => {
  return (
    <div className="genres">
      {movie?.genres.map((genre, idx) => (
        <span key={idx} className="genre">
          {genre.name}
        </span>
      ))}
    </div>
  );
};

export default Genres;
