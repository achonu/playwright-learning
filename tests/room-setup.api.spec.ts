import { test, expect } from "@playwright/test";

test("INT-002: Create room using API setup", async ({ request }) => {
  const baseURL = "https://automationintesting.online";

  // Authentication with the practice API - logging in
  const loginResponse = await request.post(`${baseURL}/api/auth/login`, {
    data: {
      username: "admin",
      password: "password",
    },
  });

  expect(loginResponse.ok()).toBe(true);

  console.log("Login status:", loginResponse.status());

  const roomName = `QA-${Date.now()}`; // creates the timestamp in milliseconds

  const newRoom = {
    roomName: roomName,
    type: "Double",
    accessible: true,
    image: "https://via.placeholder.com/150",
    description: "Room created by Playwright API setup",
    roomPrice: 150,
    features: ["WiFi", "TV"],
  };

  // Create the room using the API
  const createResponse = await request.post(`${baseURL}/api/room/`, {
    data: newRoom,
  });

  console.log("Create status:", createResponse.status());
  console.log("Create response:", await createResponse.text());

  // Check the API accepted the request
  expect(createResponse.ok()).toBe(true);

  console.log("Room name:", roomName);
});
