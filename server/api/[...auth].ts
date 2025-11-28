import { auth } from "~/lib/auth"; // Your auth config
import { toWebRequest, sendWebResponse } from "h3"; // Import BOTH helpers

export default defineEventHandler(async (event) => {
  // 1. Convert the incoming Nuxt event to a standard Request. (Your original code was correct here)
  const request = toWebRequest(event);

  // 2. The auth handler processes the request and returns a standard Response.
  const response = await auth.handler(request);

  // 3. Use the `sendWebResponse` helper to correctly apply the headers,
  //    cookies, and body from the standard Response to the Nuxt server response.
  return sendWebResponse(event, response);
});