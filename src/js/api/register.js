import { request, getHeaders, AUTH_URL } from "./index.js"

export const registerUser = (userData) =>
  request(
    `${AUTH_URL}/register`,
    {
      method: "POST",
      headers: getHeaders({ auth: false }),
      body: JSON.stringify(userData),
    },
    "Registration failed",
  )
