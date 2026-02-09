import { axiosInstance } from "./axios";

export const createDoubt = async (data) => {
  try {
    const { data: responseData } = await axiosInstance.post("/doubts", data);
    return responseData;
  } catch (error) {
    const message =
      error.response?.data?.detail ||
      error.message ||
      "Failed to create doubt";
    throw new Error(message);
  }
};

export const fetchDoubts = async () => {
  try {
    const { data: responseData } = await axiosInstance.get("/doubts");
    return responseData;
  } catch (error) {
    const message =
      error.response?.data?.detail ||
      error.message ||
      "Failed to fetch doubts";
    throw new Error(message);
  }
};

export const resolveDoubt = async (doubtId) => {
  try {
    const { data: responseData } = await axiosInstance.patch(
      `/doubts/${doubtId}/resolve`
    );
    return responseData;
  } catch (error) {
    const message =
      error.response?.data?.detail ||
      error.message ||
      "Failed to resolve doubt";
    throw new Error(message);
  }
};
