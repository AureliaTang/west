import { useEffect, useState } from "react";
import {
  createRequest,
  getRequests,
  type SupportRequest,
  type CreateSupportRequestInput,
} from "../api/requestsApi";

export function useRequests() {
  const [requests, setRequests] = useState<SupportRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadRequests() {
    try {
      setLoading(true);
      setError("");

      const data = await getRequests();
      setRequests(data);
    } catch {
      setError("Could not load support requests.");
    } finally {
      setLoading(false);
    }
  }

  async function addRequest(input: CreateSupportRequestInput) {
    const newRequest = await createRequest(input);
    setRequests((currentRequests) => [newRequest, ...currentRequests]);
  }

  useEffect(() => {
    loadRequests();
  }, []);

  return {
    requests,
    loading,
    error,
    addRequest,
  };
}