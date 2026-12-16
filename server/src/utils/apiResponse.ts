export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  meta?: {
    page?: number;
    limit?: number;
    total?: number;
  };
}

export function ok<T>(data: T, message?: string): ApiResponse<T> {
  return { success: true, data, message };
}
