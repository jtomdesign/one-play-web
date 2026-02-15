import React from "react";
import Movie from "./_Movie";

const Movies = ({ movies, handleSelectedMovie }) => {
  return (
    <div className="movies">
      {movies.map((movie, idx) => {
        return (
          <Movie
            key={idx}
            movie={movie}
            handleSelectedMovie={handleSelectedMovie}
          />
        );
      })}
    </div>
  );
};

export default Movies;
