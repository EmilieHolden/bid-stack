import { BASE_URL, getHeaders, request } from "./index.js"

export const createListing = (listingData) =>
  request(
    `${BASE_URL}/listings`,
    {
      method: "POST",
      headers: getHeaders(),
      body: JSON.stringify(listingData),
    },
    "Could not create listing",
  )
