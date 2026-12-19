import { BASE_URL, getHeaders, request } from "./index.js"

export const getProfile = (name) =>
  request(
    `${BASE_URL}/profiles/${name}?_listings=true&_wins=true`,
    { headers: getHeaders() },
    "Failed to fetch profile",
  )
