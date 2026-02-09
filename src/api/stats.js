import { axiosInstance } from "./axios";

export const getStats = async () => {
  try {
    const {data:responseData} = await axiosInstance.get("/stats");
    return responseData;
  } catch (error) {

    const message =
      error.response?.data?.detail ||
      error.message ||
      "Failed to fetch stats";
    throw new Error(message);
  }
};

export const getStatsByTopics = async () => {
  try {
    const {data:responseData} = await axiosInstance.get("/stats/by-topic");
    return responseData;
  } catch (error) {

    const message =
      error.response?.data?.detail ||
      error.message ||
      "Failed to fetch stats by topics";
    throw new Error(message);
  }
};


