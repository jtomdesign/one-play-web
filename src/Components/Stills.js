import React from "react";
import { FiExternalLink } from "react-icons/fi";
const IMAGE_URL = "https://image.tmdb.org/t/p/original/";
const Stills = ({ movie, trailerKey }) => {
  const posterBgStyle = {
    backgroundImage: `url(${IMAGE_URL + movie?.poster_path})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
  };
  return (
    <div className="stills">
      <div className="poster" style={posterBgStyle}>
        {/* <img src={IMAGE_URL + movie?.poster_path} alt="" /> */}
      </div>
      <div className="trailer">
        {trailerKey && (
          <iframe
            src={`https://www.youtube.com/embed/${trailerKey.key}`}
            title="Trailer"
            allowFullScreen
          ></iframe>
        )}
      </div>
      <div className="link-external">
        <a href={movie?.homepage} target="_blank" rel="noreferrer">
          <FiExternalLink className="icon" />
        </a>
      </div>
    </div>
  );
};

export default Stills;
