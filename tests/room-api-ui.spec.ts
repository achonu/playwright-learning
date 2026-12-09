import { test, expect } from "@playwright/test";

test("INT-003: Verify API-created room in the admin UI", async ({
  page,
  request,
}) => {
  const baseURL = "https://automationintesting.online";

  // STEP 1: Authenticate through the API
  const loginResponse = await request.post(`${baseURL}/api/auth/login`, {
    data: {
      username: "admin",
      password: "password",
    },
  });

  expect(loginResponse.status()).toBe(200);

  // STEP 2: Prepare unique room data
  const roomName = `QA-${Date.now()}`;

  const newRoom = {
    roomName: roomName,
    type: "Double",
    accessible: true,
    image: "https://via.placeholder.com/150",
    description: "Room created by Playwright API setup",
    roomPrice: 150,
    features: ["WiFi", "TV"],
  };

  // STEP 3: Create the room through the API
  const createResponse = await request.post(`${baseURL}/api/room/`, {
    data: newRoom,
  });

  expect(createResponse.status()).toBe(201);

  const createdRoom = await createResponse.json();

  // Verify that the API returned the expected room data
  expect(createdRoom.roomName).toBe(roomName);
  expect(createdRoom.type).toBe(newRoom.type);
  expect(createdRoom.roomPrice).toBe(newRoom.roomPrice);

  console.log("API created room:", createdRoom.roomName);
  console.log("Room ID:", createdRoom.roomid);

  // STEP 4: Open the admin frontend
  await page.goto(`${baseURL}/admin`);

  // STEP 5: Sign in through the browser
  await page.getByPlaceholder("Enter username").fill("admin");

  await page.getByPlaceholder("Password").fill("password");

  await page.getByRole("button", { name: "Login" }).click();

  // STEP 6: Open room management
  await page.getByRole("link", { name: "Rooms" }).click();

  // STEP 7: Verify the exact API-created room is visible
  await expect(page.getByText(roomName, { exact: true })).toBeVisible();

  console.log("UI verified room:", roomName);
});
