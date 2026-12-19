import { getHeaders, request, AUTH_URL } from "./index.js"

export const loginUser = (userData) =>
  request(
    `${AUTH_URL}/login`,
    {
      method: "POST",
      headers: getHeaders({ auth: false }),
      body: JSON.stringify(userData),
    },
    "Login failed",
  )
