import { test, expect } from "@playwright/test";

test("API-007: Partially update a post using PATCH", async ({ request }) => {
  // Add only the field to update
  const updatedFields = {
    title: "This is a updated title using PATCH",
  };

  // Send the partial update
  const response = await request.patch(
    "https://jsonplaceholder.typicode.com/posts/1",

    {
      data: updatedFields,
    },
  );

  //Verify the HTTP status
  expect(response.status()).toBe(200);

  //Parse the JSON response
  const result = await response.json();

  console.log("PATCH API Response:", result);

  //Verify the correct post was targeted
  expect(result.id).toBe(1);

  //Verify the title matches the submitted update
  expect(result.title).toBe(updatedFields.title);

  //Verify other expected fields remain present
  expect(result).toHaveProperty("body");
  expect(result).toHaveProperty("userId");
});
