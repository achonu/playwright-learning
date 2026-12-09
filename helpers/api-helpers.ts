import { APIRequestContext } from "@playwright/test";

const BASE_URL = "https://jsonplaceholder.typicode.com";

export async function getPostById(request: APIRequestContext, postId: number) {
  const response = await request.get(`${BASE_URL}/posts/${postId}`);

  return response;
}
