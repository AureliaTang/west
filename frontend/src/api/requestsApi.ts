import axios from "axios";

const API_URL = "http://localhost:4000/api/requests";

export type SupportRequest = {
  id: number;
  customerName: string;
  email: string;
  category: string;
  message: string;
  status: string;
  createdAt: string;
};

export type CreateSupportRequestInput = {
  customerName: string;
  email: string;
  category: string;
  message: string;
};

export async function getRequests() {
  const response = await axios.get<SupportRequest[]>(API_URL);
  return response.data;
}

export async function createRequest(data: CreateSupportRequestInput) {
  const response = await axios.post<SupportRequest>(API_URL, data);
  return response.data;
}