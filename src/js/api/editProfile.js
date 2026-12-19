import { BASE_URL, getHeaders, request } from "./index.js"

export const editProfile = (name, profileData) =>
  request(
    `${BASE_URL}/profiles/${name}`,
    {
      method: "PUT",
      headers: getHeaders(),
      body: JSON.stringify(profileData),
    },
    "Could not update profile",
  )
