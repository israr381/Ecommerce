export type RegisterPayload = {
  username: string;
  email: string;
  password: string;
};

export type LoginPayload = {
  email: string;
  password: string;
};

export type RegisterResponse = {
  message: string;
  username: string;
};

export type LoginResponse = RegisterResponse & {
  access_token: string;
  token_type: string;
  expires_in: number;
};

/** Passed from AuthModal after login or signup. */
export type AuthSuccessPayload = {
  username: string;
  accessToken?: string;
  expiresInSeconds?: number;
};

const API_BASE_URL = "http://127.0.0.1:8000";

async function request<T>(path: string, payload: unknown): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.detail || "Request failed.");
  }
  return data;
}

export function register(payload: RegisterPayload): Promise<RegisterResponse> {
  return request<RegisterResponse>("/auth/register", payload);
}

export function login(payload: LoginPayload): Promise<LoginResponse> {
  return request<LoginResponse>("/auth/login", payload);
}
