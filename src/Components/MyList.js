import React from "react";
import { IoMdClose } from "react-icons/io";
import { AiOutlineDelete } from "react-icons/ai";

const IMAGE_URL = "https://image.tmdb.org/t/p/original/";
const MyList = ({
  watchList,
  setWatchList,
  showMyList,
  setShowMyList,
  handleSelectedMovie,
  setNotif,
}) => {
  const deleteFromWatchList = (movieId, e, movie) => {
    // Functionality to delete movie from watchlist can be implemented here
    const updatedList = watchList.filter(movie => movie.id !== movieId);
    setWatchList(updatedList);
    setNotif(`You've DELETED ${movie.title} from Watchlist`, false);
    e.stopPropagation();
  };
  return (
    <div className={`my-list ${showMyList ? "" : "hide-list"}`}>
      <div className="list-header">
        <h1>My List ({watchList.length})</h1>
        <IoMdClose className="icon" onClick={() => setShowMyList(false)} />
      </div>
      <div className="list-container">
        {watchList.length === 0 && (
          <p>This is where your saved movies will appear.</p>
        )}
        {watchList.map(movie => (
          <div
            className="movie-card"
            key={movie.id}
            onClick={() => handleSelectedMovie(movie.id)}
          >
            <div
              className="image"
              style={{
                backgroundImage: `url(${IMAGE_URL + movie.poster})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            ></div>
            <h3 className="movie-title">{movie.title}</h3>
            <div className="delete-icon">
              <AiOutlineDelete
                className="icon"
                onClick={e => deleteFromWatchList(movie.id, e, movie)}
              />
            </div>
            <div className="my-rate">
              <span>{movie.rating} ⭐️</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyList;
