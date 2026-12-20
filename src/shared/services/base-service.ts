import { ApiRequestConfig } from "@/shared/services/types";

export class ApiError extends Error {
  readonly status: number;

  constructor({ status, statusText, url }: Response) {
    super(`Request failed: ${status} ${statusText} (${url})`);
    this.name = "ApiError";
    this.status = status;
  }
}

export const apiRequest = async <T = unknown>({ input, init }: ApiRequestConfig): Promise<T> => {
  const response = await fetch(input, init);

  if (!response.ok) {
    throw new ApiError(response);
  }

  return (await response.json()) as T;
};
