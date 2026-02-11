import { Types } from "mongoose";
export type DbId = Types.ObjectId | string;
interface BaseResponse {
  message: string;
  status: number;
  data?: Record<string, unknown>;
}

export class AppResponse {
  private message: string;
  private status: number;
  private data: Record<string, unknown> | undefined;
  constructor(message: string, status: number, data?: BaseResponse["data"]) {
    ((this.message = message), (this.status = status), (this.data = data));
  }

  toJSON() {
    return {
      message: this.message,
      status: this.status,
      data: this.data,
    };
  }
}

export class Ok extends AppResponse {
  constructor(message: string = "OK", data?: BaseResponse["data"]) {
    super(message, 200, data);
  }
}

export class Created extends AppResponse {
  constructor(message: string = "Created", data?: BaseResponse["data"]) {
    super(message, 201, data);
  }
}

export class BadRequest extends AppResponse {
  constructor(message: string = "Bad Request", data?: BaseResponse["data"]) {
    super(message, 400, data);
  }
}

export class UnAuthorized extends AppResponse {
  constructor(message: string = "Unauthorized", data?: BaseResponse["data"]) {
    super(message, 401, data);
  }
}

export class Forbidden extends AppResponse {
  constructor(message: string = "Forbidden", data?: BaseResponse["data"]) {
    super(message, 403, data);
  }
}
export class NotFound extends AppResponse {
  constructor(
    message: string = "Resource not found",
    data?: BaseResponse["data"],
  ) {
    super(message, 404, data);
  }
}

export class TooManyRequest extends AppResponse {
  constructor(
    message: string = "Too Many Request",
    data?: BaseResponse["data"],
  ) {
    super(message, 429, data);
  }
}

export class InternalServerError extends AppResponse {
  constructor(
    message: string = "Internal Server Error",
    data?: BaseResponse["data"],
  ) {
    super(message, 500, data);
  }
}
