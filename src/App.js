import React from "react";
import { useState, useEffect } from "react";
import Loader from "./Components/Loader";
import Hero from "./Components/Hero";
import Title from "./Components/Title";
import Movies from "./Components/_Movies";
import Search from "./Components/Search";
import MovieDetail from "./Components/MovieDetail";
import Footer from "./Components/Footer";
import MyList from "./Components/MyList";
import Alert from "./Components/Alert";
import { useSearch } from "./Components/useSearch";
import { useLocalStorageState } from "./Components/useLocalStorageState";
import AlertSound from "./Components/AlertSound";
import { useDebounce } from "./Components/useDebounce";
import { useFetch } from "./Components/useFetch";
import Login from "./Components/Login";


const BASE_URL = "https://api.themoviedb.org/3";
const API_KEY = process.env.REACT_APP_API_KEY;

const FULL_URL = `${BASE_URL}/movie/now_playing?api_key=${API_KEY}&language=en-US&page=1`;
const TRENDING_URL = `${BASE_URL}/trending/movie/week?api_key=${API_KEY}`;

const App = () => {
  // const [slide, setSlide] = useState([]);

  const [notif, setNotif] = useState("");
  const [showSearch, setShowSearch] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const [user, setUser] = useState(null);
  const [showLogin, setShowLogin] = useState(false);

  const [showMyList, setShowMyList] = useState(false);
  const [showAlert, setShowAlert] = useState(false);
  //Search query fetching
  const [query, setQuery] = useState("");
  const [error, setError] = useState("");

  const [watchList, setWatchList] = useLocalStorageState([], "myWatchList");

  const debouncedQuery = useDebounce(query, 500);
  const { searchResults, isLoading: isSearchLoading } = useSearch(
    debouncedQuery,
    setError
  );

  //Slider Movies fetching

  const { isLoading, value: slide } = useFetch([], FULL_URL, setError);

  //handle selected movie
  const handleSelectedMovie = (id, title) => {
    if (!user) {
      setShowLogin(true);
      return;
    }
    setSelectedId(id);
    setQuery("");
    setShowSearch(false);
    setShowMyList(false);
    // setTitle(title);
  };

  const handleLogin = (username) => {
    setUser({ name: username, avatar: "https://i.pravatar.cc/150?img=3" });
    setShowLogin(false);
  };

  const handleLogout = () => {
    setUser(null);
    setSelectedId(null);
    setShowMyList(false);
  };

  const handleCloseMovie = () => {
    setSelectedId(null);
    // setTitle("Latest Movies, Tv Shows ...");
  };

  const handleSetNotif = (message, shouldPlaySound = false) => {
    setNotif(message);
    if (shouldPlaySound) {
      setIsPlaying(true);
    }
  };

  useEffect(() => {
    if (!notif) {
      setIsPlaying(false);
    }
  }, [notif]);

  //Add Watchlist functionality
  const addWatchList = (movie, value) => {
    const watchedMovie = {
      id: movie.id,
      title: movie.title,
      poster: movie.poster_path,
      rating: ((value + movie.vote_average) / 2).toFixed(1),
    };
    console.log(watchedMovie);

    setWatchList([...watchList, watchedMovie]);
  };

  //Movies trending fetching
  const { value: trending } = useFetch([], TRENDING_URL, setError);

  useEffect(() => {
    const timer = setTimeout(() => {
      setNotif("");
      setError("");
    }, 9000);
    return () => clearTimeout(timer);
  }, [notif, error]);

  return (
    <div className="App">
      {selectedId ? (
        <MovieDetail
          selectedId={selectedId}
          handleCloseMovie={handleCloseMovie}
          setShowSearch={setShowSearch}
          addWatchList={addWatchList}
          setShowMyList={setShowMyList}
          watchList={watchList}
          setWatchList={setWatchList}
          setNotif={handleSetNotif}
          setError={setError}
        />
      ) : (
        <>
          {isLoading && <Loader />}
          {error && <Alert message={error} />}
          {!isLoading && !error && (
            <Hero
              slide={slide}
              setShowSearch={setShowSearch}
              handleSelectedMovie={handleSelectedMovie}
              addWatchList={addWatchList}
              setShowMyList={setShowMyList}
              user={user}
              handleLogout={handleLogout}
            />
          )}
          <div className="container">
            <Title title="Trending now" />
            <Movies
              movies={trending}
              handleSelectedMovie={handleSelectedMovie}
            />
          </div>
        </>
      )}

      <Search
        movies={searchResults}
        showSearch={showSearch}
        setShowSearch={setShowSearch}
        setQuery={setQuery}
        query={query}
        handleSelectedMovie={handleSelectedMovie}
        isLoading={isSearchLoading}
      />
      <MyList
        watchList={watchList}
        setWatchList={setWatchList}
        showMyList={showMyList}
        setShowMyList={setShowMyList}
        handleSelectedMovie={handleSelectedMovie}
        setNotif={handleSetNotif}
      />
      <Footer />
      <AlertSound isPlaying={isPlaying} />
      {error || notif ? (
        <Alert
          showAlert={showAlert}
          setShowAlert={setShowAlert}
          message={error || notif}
          error={error}
          notif={notif}
          setError={setError}
          setNotif={handleSetNotif}
          setIsPlaying={setIsPlaying}
        />
      ) : null}
      
      {showLogin && (
        <Login
          onLogin={handleLogin}
          onClose={() => setShowLogin(false)}
        />
      )}
    </div>
  );
};

export default App;
