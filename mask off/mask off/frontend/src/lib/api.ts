export type GenerateResponse = {
  validation: string;
  metaphor: string;
  suggestion: string;
  share: string;
};

export type VoiceResponse = {
  audio: string;
  format: string;
};

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000";

async function parseJsonResponse<T>(response: Response): Promise<T> {
  const payload = await response.json();

  if (!response.ok) {
    const message = payload?.detail || payload?.error || "Request failed";
    throw new Error(message);
  }

  return payload as T;
}

export async function generateEmotionalResponse(text: string): Promise<GenerateResponse> {
  const response = await fetch(`${API_BASE_URL}/generate`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ text }),
  });

  return parseJsonResponse<GenerateResponse>(response);
}

export async function generateVoiceSupport(text: string): Promise<string> {
  const response = await fetch(`${API_BASE_URL}/voice`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ text }),
  });

  const payload = await parseJsonResponse<VoiceResponse>(response);
  return `data:audio/${payload.format};base64,${payload.audio}`;
}