import { request } from "./index.js"

const API_URL = "https://v2.api.noroff.dev/auth/register"

export const registerUser = (userData) =>
  request(
    API_URL,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(userData),
    },
    "Registration failed",
  )
