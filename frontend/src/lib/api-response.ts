const BACKEND_UNAVAILABLE_MESSAGE =
  "Backend unavailable. Start the backend and try again.";

function getFallbackMessage(status: number, fallbackMessage: string) {
  if (status >= 500) {
    return BACKEND_UNAVAILABLE_MESSAGE;
  }

  return fallbackMessage;
}

export async function readApiResponse<T>(response: Response, fallbackMessage: string): Promise<T> {
  const contentType = response.headers.get("content-type") ?? "";

  if (contentType.includes("application/json")) {
    return (await response.json()) as T;
  }

  const text = (await response.text()).trim();
  throw new Error(text || getFallbackMessage(response.status, fallbackMessage));
}

export function getApiErrorMessage(error: unknown, fallbackMessage: string) {
  if (error instanceof Error) {
    if (error.message.includes("Failed to fetch")) {
      return BACKEND_UNAVAILABLE_MESSAGE;
    }

    return error.message;
  }

  return fallbackMessage;
}
