import { test, expect } from "@playwright/test";

test("INT-004: Verify UI-created room through the API", async ({
  page,
  request,
}) => {
  const baseURL = "https://automationintesting.online";

  const roomName = `UI-QA-${Date.now()}`;
  const roomPrice = 175;

  // STEP 1: Log in through the browser
  await page.goto(`${baseURL}/admin`);

  // Use your login locators here
  await page.getByPlaceholder("Username").fill("admin");
  await page.getByPlaceholder("Password").fill("password");
  await page.getByRole("button", { name: "Login" }).click();

  // STEP 2: Open room management
  await page.getByRole("link", { name: "Rooms" }).click();

  // STEP 3: Create the room through the UI

  await page.getByTestId("roomName").fill(roomName);

  // Select room type
  await page.locator("#type").selectOption("Family");

  // Select acessibility
  await page.locator("#accessible").selectOption("false");

  // Enter the room price
  await page.locator("#roomPrice").fill(roomPrice.toString());

  // Select the features of the room
  await page.getByRole("checkbox", { name: "WiFi" }).check();
  await page.getByRole("checkbox", { name: "TV" }).check();
  await page.getByRole("checkbox", { name: "Refreshments" }).check();

  // Click the create button
  await page.locator("#createRoom").click();

  // STEP 4: Retrieve the rooms through the API
  const response = await request.get(`${baseURL}/api/room/`);

  expect(response.status()).toBe(200);

  const result = await response.json();

  // STEP 5: Find the room created through the browser
  const createdRoom = result.rooms.find(
    (room: { roomName: string }) => room.roomName === roomName,
  );

  // STEP 6: Verify the backend data
  expect(createdRoom).toBeDefined();
  expect(createdRoom.roomName).toBe(roomName);
  expect(createdRoom.roomPrice).toBe(roomPrice);
  expect(createdRoom.type).toBe("Family");
  expect(createdRoom.accessible).toBe(false);
  expect(createdRoom.features).toEqual(
    expect.arrayContaining(["WiFi", "TV", "Refreshments"]),
  );

  console.log("UI-created room verified through API:", createdRoom);
});
