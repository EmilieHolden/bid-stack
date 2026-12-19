import { getHeaders, request } from "./index.js"

const API_URL = "https://v2.api.noroff.dev/auth/login"

export const loginUser = (userData) =>
  request(
    API_URL,
    {
      method: "POST",
      headers: getHeaders(),
      body: JSON.stringify(userData),
    },
    "Login failed",
  )
