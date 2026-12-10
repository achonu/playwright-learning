import { test, expect } from "@playwright/test";

test("API-008: Delete an existing post", async ({ request }) => {
  // Identify the resource to delete
  const postId = 1;

  // Send the DELETE request
  const response = await request.delete(
    `https://jsonplaceholder.typicode.com/posts/${postId}`,
  );

  // Verify the HTTP response
  expect(response.status()).toBe(200);
  expect(response.ok()).toBe(true);

  // Display the response
  console.log("DELETE status:", response.status());

  console.log("DELETE response body:", await response.text());
});
