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

export async function signUpUser(payload: SignUpPayload): Promise<SignUpResponse> {
  const { data } = await apiClient.post('/users', { user: payload })
  return data
}
