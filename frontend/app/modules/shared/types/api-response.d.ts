export interface ApiResponse<T> {
  httpStatus: number;
  success: boolean;
  message: string;
  errors?: any;
  errorCode?: string | null;
  data: T;
}
