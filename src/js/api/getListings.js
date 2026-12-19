import { BASE_URL, request } from "./index.js"

export const getListings = () =>
  request(
    `${BASE_URL}/listings?_bids=true&_seller=true&sort=created&sortOrder=desc`,
    {},
    "Failed to fetch listings",
  )
