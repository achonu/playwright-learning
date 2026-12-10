import { test, expect } from "@playwright/test";

test("API-006: Update an existing post using PUT", async ({ request }) => {
  // Define the replacement data
  const updatedPost = {
    id: 1,
    title: "Updated Playwright API Test",
    body: "Learning how PUT requests work",
    userId: 1,
  };

  // Send a PUT request to update post 1
  const response = await request.put(
    "https://jsonplaceholder.typicode.com/posts/1",
    {
      data: updatedPost,
    },
  );

  // Verify successful response
  expect(response.status()).toBe(200);

  // Parse the response body
  const result = await response.json();

  console.log("PUT API Response:", result);

  // Validate the returned resource
  expect(result.id).toBe(updatedPost.id);
  expect(result.title).toBe(updatedPost.title);
  expect(result.body).toBe(updatedPost.body);
  expect(result.userId).toBe(updatedPost.userId);
});
