import React, { useEffect, useState } from "react";
import Navbar from "./Navbar";
import Rating from "@mui/material/Rating";
import Control from "./Control";
import Details from "./Details";
import Ratings from "./Ratings";
import Stills from "./Stills";
import Genres from "./Genres";
import Crews from "./Crews";
import Title from "./Title";
import { useKey } from "./useKey";

const BASE_URL = "https://api.themoviedb.org/3";
const API_KEY = "d960477bf098eed6c42f45d8345afc0b"; // Replace with your actual API key

const IMAGE_URL = "https://image.tmdb.org/t/p/original/";

const MovieDetail = ({
  selectedId,
  handleCloseMovie,
  setShowSearch,
  addWatchList,
  setShowMyList,
  watchList,
  setWatchList,
  setNotif,
  setError,
}) => {
  const [movie, setMovie] = useState(null);
  const [trailerKey, setTrailerKey] = useState(null);
  const [crew, setCrew] = useState([]);
  const [cast, setCast] = useState([]);
  const [num, setNum] = useState(0);
  const [value, setValue] = useState(null);

  useEffect(() => {
    const getMovieDetail = async () => {
      try {
        const res = await fetch(
          `${BASE_URL}/movie/${selectedId}?api_key=${API_KEY}&language=en-US`
        );
        if (!res.ok) throw new Error("Network response was not ok");

        const data = await res.json();
        setMovie(data);
      } catch (error) {
        setError(error.message);
      }
    };
    getMovieDetail();
  }, [selectedId, setError]);

  //Fetching trailer
  useEffect(() => {
    const getMovieTrailer = async () => {
      try {
        const res = await fetch(
          `${BASE_URL}/movie/${selectedId}/videos?api_key=${API_KEY}&language=en-US`
        );
        if (!res.ok) throw new Error("Network response was not ok");

        const data = await res.json();
        const trailerVideo = data.results.find(
          video =>
            video.type === "Trailer" &&
            video.site === "YouTube" &&
            video.official === true
        );
        setTrailerKey(trailerVideo);
      } catch (error) {
        setError(error.message);
      }
    };

    getMovieTrailer();
  }, [selectedId, setError]);

  //Fetching Crew

  useEffect(() => {
    const getMovieCrew = async () => {
      try {
        const res = await fetch(
          `${BASE_URL}/movie/${selectedId}/credits?api_key=${API_KEY}&language=en-US`
        );
        if (!res.ok) throw new Error("Network response was not ok");

        const data = await res.json();
        setCrew(data.crew);
        setCast(data.cast);
      } catch (error) {
        setError(error.message);
      }
    };
    getMovieCrew();
  }, [selectedId, setError]);

  const bgStyle = {
    backgroundImage: `url(${IMAGE_URL + movie?.backdrop_path})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
  };

  //add watched Movie
  const onWatchedmovie = () => {
    addWatchList(movie, value);
    setShowMyList(true);
    setNotif(`You've added ${movie.title} to Watchlist`, true);
  };

  //Change document title
  useEffect(() => {
    if (!movie?.title) return;
    document.title = `OnePlay | ${movie?.title}`;
    return function () {
      document.title = "OnePlay | Latest Movies, Tv Shows ...";
      console.log(`Document title reset on unmount ${movie?.title}`);
    };
  }, [movie?.title]);

  //close movie on press escape

  useKey(handleCloseMovie, "Escape", false);

  return (
    <div style={bgStyle} className="movie-detail">
      <Navbar
        classname="nav-no-absolute"
        setShowSearch={setShowSearch}
        setShowMyList={setShowMyList}
      />
      <div className="container">
        <Control handleCloseMovie={handleCloseMovie} />
        <div className="details-header">
          {/* <div style={{ color: "#fff" }}>{selectedId}</div>; */}
          <Details movie={movie} />
          <Ratings movie={movie} value={value} />
        </div>
        <Stills movie={movie} trailerKey={trailerKey} />
        <Genres movie={movie} />
        <Title title="Overview" />
        <div className="overview">
          <p>{movie?.overview}</p>
          <div className="btn-watch">
            <h1 className="num">{num === -1 ? 0 : num}</h1>
            {watchList.includes(
              watchList.find(item => item.id === movie?.id)
            ) ? (
              <p className="watched">Added to Watchlist</p>
            ) : (
              <>
                {!value ? (
                  <Rating
                    value={value}
                    className="rate"
                    defaultValue={10}
                    name="half-rating"
                    precision={0.5}
                    max={10}
                    size="small"
                    onChange={(event, newValue) => {
                      setValue(newValue);
                    }}
                    onChangeActive={(event, newValue) => {
                      setNum(newValue);
                    }}
                    sx={{
                      "& .MuiRating-iconFilled": {
                        color: "#ffb400", // filled stars
                      },
                      "& .MuiRating-iconHover": {
                        color: "#ffb400", // hover color
                      },
                      "& .MuiRating-iconEmpty": {
                        color: "#ccc", // empty stars
                      },
                    }}
                  />
                ) : (
                  <button className="watchlist" onClick={onWatchedmovie}>
                    + Add to Watchlist
                  </button>
                )}
              </>
            )}
          </div>
        </div>
        <Crews crew={crew} />
        <div className="casts">
          <Title title="Top Billed Cast" />
          <div className="cast-list">
            {cast.slice(0, 6).map((member, idx) => (
              <div key={idx} className="cast-member">
                <div className="image">
                  <img
                    src={`${
                      member.profile_path
                        ? IMAGE_URL + member?.profile_path
                        : "/default.webp"
                    }`}
                    alt={member.name}
                  />
                </div>
                <p className="name">{member.name}</p>
                <span className="character">{member.character}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetail;
