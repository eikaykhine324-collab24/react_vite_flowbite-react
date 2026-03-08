import React, { useRef } from "react";
import {
  Button,
  Navbar,
  NavbarBrand,
  NavbarCollapse,
  NavbarLink,
  NavbarToggle,
  TextInput,
} from "flowbite-react";
import { Link } from "react-router";
import { api_key, api } from "../api/api";
import { useDispatch } from "react-redux";
import { fetchMovies } from "../redux/action/movies";

const Header = () => {
  const movieName = useRef("");
  const dispatch = useDispatch();
  const searchMovie = async () => {
    console.log(movieName.current.value);
    if (movieName.current.value !== "") {
      const res = await api.get(
        `/search/movie?query=${movieName.current.value}&api_key=${api_key}`
      );
      dispatch(fetchMovies(res.data.results));
    } else {
      const res = await api.get(`/movie/now_playing?api_key=${api_key}`);
      dispatch(fetchMovies(res.data.results));
    }
  };
  return (
    <Navbar fluid rounded>
      <Link to="/">
        <span className="self-center whitespace-nowrap text-xl font-semibold dark:text-white">
          Code Lab Movie Channel
        </span>
      </Link>
      <div className="flex md:order-2">
        <form className="flex items-center justify-center">
          <TextInput placeholder="Search..." ref={movieName} />
          <button
            type="button"
            onClick={() => searchMovie()}
            className="bg-gray-900 text-white p-2 rounded-lg ms-1"
          >
            Search
          </button>
        </form>
      </div>
    </Navbar>
  );
};

export default Header;
