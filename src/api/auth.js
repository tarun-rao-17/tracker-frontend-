import { axiosInstance } from "./axios";

// LOGIN → form-data
export const login = async ({ username, password }) => {
  try {
    const formData = new URLSearchParams();
    formData.append("username", username);
    formData.append("password", password);

    const { data } = await axiosInstance.post(
      "/auth/login",
      formData,
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
      }
    );

    return data;
  } catch (error) {
    const message =
      error.response?.data?.detail ||
      error.message ||
      "Failed to login";
    throw new Error(message);
  }
};

// REGISTER → JSON
export const register = async (userData) => {
  try {
    const { data } = await axiosInstance.post(
      "/auth/register",
      userData
    );
    return data;
  } catch (error) {
    const message =
      error.response?.data?.detail ||
      error.message ||
      "Failed to register";
    throw new Error(message);
  }
};
