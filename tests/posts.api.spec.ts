import { test, expect } from "@playwright/test";

test("API-002: Create a post using POST", async ({ request }) => {
  // Prepare the test body
  const newPost = {
    title: "My first API POST test",
    body: "Learning Playwright API Testing",
    userId: 1,
  };

  // Act: Send the POST request
  const response = await request.post(
    "https://jsonplaceholder.typicode.com/posts",
    {
      data: newPost,
    },
  );

  // Verify the HTTP response status
  expect(response.status()).toBe(201);

  // Parse the response body
  const createdPost = await response.json();

  console.log("POST API Response:", createdPost);

  // Verify the API returned our submitted values
  expect(createdPost.title).toBe(newPost.title);
  expect(createdPost.body).toBe(newPost.body);
  expect(createdPost.userId).toBe(newPost.userId);

  // Verify the API returned a numeric ID
  expect(createdPost).toHaveProperty("id");
  expect(typeof createdPost.id).toBe("number");
});
