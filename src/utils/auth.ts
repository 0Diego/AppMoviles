export interface AuthResponse {
  token: string;
}

interface AuthErrorResponse {
  non_field_errors?: string[];
  detail?: string;
}

export async function login(
  username: string,
  password: string,
): Promise<string> {
  const response = await fetch("http://127.0.0.1:8000/api/v1/auth/login/", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ username: username.trim(), password }),
  });

  if (!response.ok) {
    let serverDetail: string | undefined;
    try {
      const errorData: AuthErrorResponse = await response.json();
      serverDetail = errorData.non_field_errors?.[0] ?? errorData.detail;
    } catch {
      serverDetail = undefined;
    }

    if (response.status === 400) {
      const baseMessage =
        "Usuario o contraseña incorrectos (verifica mayúsculas/minúsculas y usa el username, no el correo).";
      throw new Error(serverDetail ? `${baseMessage} (${serverDetail})` : baseMessage);
    }

    throw new Error(
      serverDetail
        ? `Error del servidor (HTTP ${response.status}): ${serverDetail}`
        : `Error del servidor (HTTP ${response.status})`,
    );
  }

  const data: AuthResponse = await response.json();
  if (!data.token) {
    throw new Error("El servidor no devolvió un token de sesión.");
  }

  return data.token;
}
