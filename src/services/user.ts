import apiClient from './apiClient'

export interface SignUpPayload {
  name: string;
  email: string;
  password: string;
}

export interface SignUpResponse {
  id: string;
  name: string;
  email: string;
}

export interface SignInPayload {
  email: string;
  password: string;
}

export interface SignInResponse {
  token: string;
}

export async function signUpUser(payload: SignUpPayload): Promise<SignUpResponse> {
  const { data } = await apiClient.post('/users', { user: payload })
  return data
}

export async function signInUser(payload: SignInPayload): Promise<SignInResponse> {
  const { data } = await apiClient.post('/login', payload)
  return data
}
