export interface AuthResponse {
  token: string;
}

export async function login(
  username: string,
  password: string,
): Promise<string> {
  console.log("LOGIN", JSON.stringify({ username, password }));
  const response = await fetch("http://192.168.0.11:8000/api/v1/auth/login/", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ username, password }),
  });
  if (!response.ok) {
    throw new Error("Credenciales Invalidas");
  }

  const data: AuthResponse = await response.json();
  return data.token;
}
