import { test, expect } from "@playwright/test";

test("API-009: Verify bearer token authentication", async ({ request }) => {
  const url = "https://httpbin.org/bearer";

  // Request without authentication
  const unauthenticatedResponse = await request.get(url);

  // The API rejects the request
  expect(unauthenticatedResponse.status()).toBe(401);

  // A dummy token for our pratice endpoint
  const token = "Learning-token";

  // Send the request with an authorization header
  const authenticatedResponse = await request.get(url, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  // The API accepts the request
  expect(authenticatedResponse.status()).toBe(200);
  expect(authenticatedResponse.ok()).toBe(true);

  // Parse the returned JSON
  const result = await authenticatedResponse.json();

  console.log("Authenticated API Response:", result);

  // Verify the response reports successful authentication
  expect(result.authenticated).toBe(true);
  expect(result.token).toBe(token);
});
