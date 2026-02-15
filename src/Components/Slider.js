import React, { useEffect, useState } from "react";
import { FaPlay } from "react-icons/fa";
import { FaBookmark } from "react-icons/fa";
import { FaPlus } from "react-icons/fa6";

const BASE_URL = "https://api.themoviedb.org/3";
const API_KEY = "d960477bf098eed6c42f45d8345afc0b";
const IMAGE_URL = "https://image.tmdb.org/t/p/original";

const Slider = ({ item, handleSelectedMovie, addWatchList }) => {
  const [titleLogo, setTitleLogo] = useState(null);
  const [genres, setGenres] = useState([]);

  useEffect(() => {
    const fetchLogo = async () => {
      try {
        const res = await fetch(
          `${BASE_URL}/${item.media_type || "movie"}/${
            item.id
          }/images?api_key=${API_KEY}&include_image_language=en,null`
        );
        if (!res.ok) throw new Error("Failed to fetch movie images");

        const data = await res.json();

        // Prefer English logo, fallback to first available
        const logo =
          data.logos.find(l => l.iso_639_1 === "en") || data.logos[0];

        if (logo?.file_path) {
          setTitleLogo(`${IMAGE_URL}${logo.file_path}`);
        } else {
          setTitleLogo(null);
        }
      } catch (err) {
        console.error("Error fetching movie logo:", err);
      }
    };

    fetchLogo();
  }, [item.id]);

  useEffect(() => {
    const getGenres = async () => {
      const data = await fetch(
        `${BASE_URL}/genre/movie/list?api_key=${API_KEY}&language=en-US`
      );
      const genresData = await data.json();

      const movieGenres = genresData.genres.filter(
        genre => genre.id === item.genre_ids.find(id => id === genre.id)
      );
      setGenres(movieGenres);
    };
    getGenres();
  }, []);

  return (
    <div
      style={{
        background: `url(${
          IMAGE_URL + item.backdrop_path
        }) no-repeat center center/cover`,
      }}
      className="slide"
    >
      <div className="slide-content">
        <div className="logo_title">
          {titleLogo ? (
            <img src={titleLogo} alt={item.title || item.name} />
          ) : (
            <h2>{item.title || item.name}</h2>
          )}
        </div>
        <div className="genres">
          {genres.map(genre => {
            return (
              <span className="genre" key={genre.id}>
                {genre.name}
              </span>
            );
          })}
        </div>
        <p className="overview">{item.overview}</p>
        <div className="buttons">
          <button
            className="btn play"
            onClick={() => handleSelectedMovie(item.id)}
          >
            <span>Watch Now</span> <FaPlay />
          </button>
          {/* <button className="btn moreinfo" onClick={() => addWatchList(item)}>
            <span>Add to list</span> <FaPlus />
          </button> */}
        </div>
      </div>
    </div>
  );
};

export default Slider;
