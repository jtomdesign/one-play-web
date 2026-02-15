import React, { useRef } from "react";
import { IoMdClose } from "react-icons/io";
import Movie from "./_Movie";
import { useKey } from "./useKey";

const Search = ({
  movies,
  showSearch,
  setShowSearch,
  setQuery,
  query,
  handleSelectedMovie,
  isLoading,
}) => {
  const handlingClose = () => {
    // if (document.activeElement === inputEl) return;
    setShowSearch(false);
    setQuery("");
  };
  
  //Open Search component

  const inputEl = useRef(null);

  useKey(
    function () {
      setShowSearch(s => (s === true ? false : true));
      inputEl.current.focus();
      setQuery("");
    },
    "f",
    true
  );

  return (
    <div className={`search-container ${showSearch ? "" : "hide-container"}`}>
      <div className="close">
        <IoMdClose onClick={handlingClose} />
      </div>

      <form className="search-form" action="">
        <input
          type="search"
          name="search"
          id="search"
          className="search"
          placeholder="Search Movie"
          value={query}
          onChange={e => setQuery(e.target.value)}
          ref={inputEl}
        />
        <button type="submit" className="btn">
          Search
        </button>
      </form>
      {isLoading && <p style={{ color: "white", fontSize: "2rem" }}>Loading...</p>}
      {!isLoading && query === "" && <h2>Type to search movie</h2>}
      {!isLoading && movies.length > 0 && (
        <div className="movies search-movie ">
          {movies.map((movie) => {
            return (
              <Movie
                key={movie.id}
                movie={movie}
                handleSelectedMovie={handleSelectedMovie}
              />
            );
          })}
        </div>
      )}

      {Array.isArray(movies) && movies.length === 0 && query && (
        <h2>No movie found</h2>
      )}
    </div>
  );
};

export default Search;
