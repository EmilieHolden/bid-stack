const apiKey = "c00ac5a1-90e9-45ce-bb96-eeea8ffd9753"
export const BASE_URL = "https://v2.api.noroff.dev/auction"

export const getHeaders = () => {
  const accessToken = localStorage.getItem("token")

  const headers = {
    "X-Noroff-API-Key": apiKey,
    "Content-Type": "application/json",
  }

  if (accessToken) {
    headers.Authorization = `Bearer ${accessToken}`
  }

  return headers
}

export const request = async (
  url,
  options = {},
  fallbackMessage = "Something went wrong",
) => {
  let response

  try {
    response = await fetch(url, options)
  } catch {
    throw new Error(
      "Could not connect to the server. Check your internet connection and try again.",
    )
  }

  if (response.status === 204) {
    return null
  }

  let data = null
  try {
    data = await response.json()
  } catch {}

  if (!response.ok) {
    throw new Error(data?.errors?.[0]?.message || fallbackMessage)
  }

  return data?.data
}
