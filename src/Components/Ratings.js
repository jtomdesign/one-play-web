import React from "react";

const Ratings = ({ movie, value }) => {
  return (
    <div className="ratings">
      <div className="rates rating">
        <h3>Rating </h3>
        <span className="rating-score">
          {movie?.vote_average.toFixed(1)}⭐️
        </span>
      </div>
      {/* <div className="rates your-rating ">
        <h3>Your Rating</h3>
        <span className="rate-score">{!value ? "N/A" : value} ⭐️</span>
      </div> */}
      <div className="rates popularity">
        <h3>Popularity</h3>
        <span className="popularity-score">{movie?.popularity.toFixed(1)}</span>
      </div>
    </div>
  );
};

export default Ratings;
