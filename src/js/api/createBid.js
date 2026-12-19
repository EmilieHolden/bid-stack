import { BASE_URL, getHeaders, request } from "./index.js"

export const createBid = (id, amount) =>
  request(
    `${BASE_URL}/listings/${id}/bids`,
    {
      method: "POST",
      headers: getHeaders(),
      body: JSON.stringify({ amount }),
    },
    "Could not place bid",
  )
