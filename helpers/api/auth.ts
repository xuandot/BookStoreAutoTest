import { APIRequestContext } from "@playwright/test";
export async function getAuth(
  request: APIRequestContext,
  username: string,
  password: string,
) {
  const response = await request.post("/Account/v1/Login", {
    data: {
      userName: username,
      password: password,
    },
  });
  if (!response.ok()) {
    throw new Error(
      `Login failed: ${response.status()}` + (await response.text()),
    );
  }
  const body = await response.json();
  if (!body.userId || !body.token) {
    throw new Error(`Invalid login response: ${JSON.stringify(body)}`);
  }
  return { userId: body.userId, token: body.token };
}
