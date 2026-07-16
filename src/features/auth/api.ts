import api from "@/lib/axios";
import type { RegisterRequest, LoginRequest } from "./types";

export const registerUser = (payload: RegisterRequest) =>
  api.post("/users/register", payload);

export const loginUser = (
  payload: LoginRequest
) => api.post("/users/login", payload);