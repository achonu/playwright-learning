import { test, expect } from "@playwright/test";
import { getPostById } from "../helpers/api-helpers";

test("API-010: Retrieve posts using a reusable helper", async ({ request }) => {
  // Retrieve post 1 using our helper
  const response1 = await getPostById(request, 1);

  // Vaildate the first post
  expect(response1.status()).toBe(200);

  const post1 = await response1.json();

  expect(post1.id).toBe(1);
  expect(post1).toHaveProperty("title");

  // Reuse the same helper to retrieve post 2
  const response2 = await getPostById(request, 2);

  // Vaildate the first post
  expect(response2.status()).toBe(200);

  const post2 = await response2.json();

  expect(post2.id).toBe(2);
  expect(post2).toHaveProperty("title");

  // Display results
  console.log("Post 1 ID:", post1.id);
  console.log("Post 2 ID:", post2.id);
});
