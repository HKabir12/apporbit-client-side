import axios from "axios";

const axiosInstance = axios.create({
  baseURL: `https://app-orbit-nine.vercel.app`,
});

const useAxios = () => {

  return axiosInstance;
};

export default useAxios;
