import axios from "axios";

export const api_key = "454e39bd7a2412f93de18bc8ef88b1ce";

export const api = axios.create({
  baseURL: " https://api.themoviedb.org/3",
});
