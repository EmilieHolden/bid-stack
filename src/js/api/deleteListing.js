import { BASE_URL, getHeaders, request } from "./index.js"

export const deleteListing = (id) =>
  request(
    `${BASE_URL}/listings/${id}`,
    { method: "DELETE", headers: getHeaders() },
    "Could not delete listing",
  )
