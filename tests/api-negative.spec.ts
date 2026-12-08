import { test, expect } from "@playwright/test";

test("API-004: Handle HTTP 400 response", async ({ request }) => {
  // Request a deliberate 400 response
  const response = await request.get("https://httpbin.org/status/400");

  console.log("400 response status:", response.status());

  //Assert: The expected error status is returned
  expect(response.status()).toBe(400);
  expect(response.ok()).toBe(false);
});

test("API-005: Handle HTTP 500 response", async ({ request }) => {
  // Request a deliberate 500 response
  const response = await request.get("https://httpbin.org/status/500");

  console.log("500 response status:", response.status());

  //Assert: The expected error status is returned
  expect(response.status()).toBe(500);
  expect(response.ok()).toBe(false);
});
