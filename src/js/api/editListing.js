import { BASE_URL, getHeaders, request } from "./index.js"

export const editListing = (id, listingData) =>
  request(
    `${BASE_URL}/listings/${id}`,
    {
      method: "PUT",
      headers: getHeaders(),
      body: JSON.stringify(listingData),
    },
    "Could not edit listing",
  )
