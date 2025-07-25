import { AuthError } from "next-auth";

export class TooManyRequests extends AuthError {
  static type = "TooManyRequests";
  name = "root";
  message = "Too many requests, try again later.";
}

export class UknownError extends Error {
  static type = "UknownError";
  name = "root";
  message = "Something went wrong!";
}
