export type ApiErrorCode =
  | "validation_error"
  | "method_not_found"
  | "insufficient_balance"
  | "unexpected_error";

export class ApiError extends Error {
  code: ApiErrorCode;
  status: number;

  constructor(params: { code: ApiErrorCode; message: string; status: number }) {
    super(params.message);
    this.code = params.code;
    this.status = params.status;
  }
}
