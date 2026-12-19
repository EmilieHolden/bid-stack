import { BASE_URL, getHeaders, request } from "./index.js"

export const getProfileBids = (name) =>
  request(
    `${BASE_URL}/profiles/${name}/bids?_listings=true`,
    { headers: getHeaders() },
    "Failed to fetch bids",
  )
