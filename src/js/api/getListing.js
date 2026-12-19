import { BASE_URL, request } from "./index.js"

export const getListing = (id) =>
  request(
    `${BASE_URL}/listings/${id}?_bids=true&_seller=true`,
    {},
    "Failed to fetch listing",
  )
