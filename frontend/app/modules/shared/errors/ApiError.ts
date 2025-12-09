export class ApiError extends Error {
  errors?: any | null;
  errorCode?: string | null;
  status?: number | null;
  httpStatus?: number | null;

  constructor({
    message,
    errors,
    errorCode,
    status,
    httpStatus,
  }: {
    message: string | null;
    errors?: any | null;
    errorCode?: string | null;
    status?: number | null;
    httpStatus?: number | null;
  }) {
    super(message ?? "Something went wrong");
    this.name = "ApiError";
    this.errors = errors;
    this.errorCode = errorCode;
    this.status = status;
    this.httpStatus = httpStatus;
    Object.setPrototypeOf(this, ApiError.prototype);
  }
}
