import React, { useEffect } from "react";
import { Card } from "flowbite-react";
import { useNavigate, useParams } from "react-router";
import { api, api_key } from "../api/api";
import { useDispatch, useSelector } from "react-redux";
import { removeSelectMovie, selectMovie } from "../redux/action/movies";
import { Spinner } from "flowbite-react";
const Detail = () => {
  const { movieId } = useParams();
  const dispatch = useDispatch();
  const movieDetail = async () => {
    const res = await api.get(`/movie/${movieId}?api_key=${api_key}`);
    dispatch(selectMovie(res.data));
  };
  useEffect(() => {
    if (movieId) {
      movieDetail();
    }
    return () => dispatch(removeSelectMovie({}));
  }, []);

  let movie = useSelector((state) => state.movies.movie);

  const navigate = useNavigate();
  return (
    <div className="container mx-auto">
      <div className="">
        <span className="my-2" onClick={() => navigate("/")}>
          <i className="fa-solid fa-arrow-left"></i>Back
        </span>
      </div>
      {JSON.stringify(movie) == "{}" ? (
        <div className="text-center">
          <h1>
            <Spinner aria-label="Extra large spinner example" size="xl" />
          </h1>
        </div>
      ) : (
        <div className="">
          <Card
            imgAlt="Meaningful alt text for an image that is not purely decorative"
            imgSrc={`https://image.tmdb.org/t/p/w500/${movie.poster_path}`}
          >
            <h5 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
              {movie.title}
            </h5>
            <p className="font-normal text-gray-700 dark:text-gray-400">
              {movie.overview}
            </p>

            <div>
              <span className="bg-black text-white p-3 rounded-xl size-10">
                <i className="fa-solid fa-star mb-3 me-2"></i>
                {movie.vote_average}
              </span>
              <span className="ms-3 bg-black text-white p-3 rounded-xl">
                <i className="fa-solid fa-calendar me-2"></i>
                {movie.release_date}
              </span>

              <span className="ms-3 bg-black text-white p-3 rounded-xl">
                <i className="fa-solid fa-users me-2"></i>
                {movie.vote_count}
              </span>
              <span className="ms-3 bg-black text-white p-3 rounded-xl">
                <i className="fa-solid fa-fire me-2"></i>
                {movie.popularity}
              </span>
              <span className="ms-3 bg-black text-white p-3 rounded-xl">
                <i className="fa-solid fa-earth-americas me-2"></i>
                {movie.production_countries[0].name}
              </span>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
};

export default Detail;
