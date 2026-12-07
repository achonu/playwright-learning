import { test, expect, request } from "@playwright/test";

test("API-001: GET user by ID", async ({ request }) => {
  // Send a GET request
  const response = await request.get(
    "https://jsonplaceholder.typicode.com/users/1",
  );

  // Verify HTTP status
  expect(response.status()).toBe(200);

  //Convert the JSON response body to an object
  const user = await response.json();

  //Print the returned data
  console.log("API Response:", user);

  //Verify the expected values
  expect(user.id).toBe(1);
  expect(user.name).toBe("Leanne Graham");
  expect(user.email).toBe("Sincere@april.biz");

  // Vaildate nested JSON properties
  expect(user.address.city).toBe("Gwenborough");
  expect(user.company.name).toBe("Romaguera-Crona");

  // Validate data types
  expect(typeof user.id).toBe("number");
  expect(typeof user.email).toBe("string");
  expect(typeof user.address.geo.lat).toBe("string");

  // Validate required fields
  expect(user).toHaveProperty("name");
  expect(user).toHaveProperty("email");
  expect(user).toHaveProperty("address");
});

test("API-003: GET nonexistent post returns 404", async ({ request }) => {
  const response = await request.get(
    "https://jsonplaceholder.typicode.com/posts/101",
  );

  console.log("Response status:", response.status());

  expect(response.status()).toBe(404);
});
