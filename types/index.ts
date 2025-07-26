import { AuthError } from "next-auth";

export class InvalidToken extends AuthError {
  static type = "InvalidToken";
  name = "field";
  message = "Invalid code.";
}

export class ExpiredToken extends AuthError {
  static type = "InvalidToken";
  name = "field";
  message = "This code has expired.";
}

export class TooManyRequests extends AuthError {
  static type = "TooManyRequests";
  name = "root";
  message = "Too many requests, try again later.";
}

export class SignInError extends AuthError {
  static type = "SignInError";
  name = "field";
  message = "Invalid password.";
}

export class UknownError extends Error {
  static type = "UknownError";
  name = "root";
  message = "Something went wrong!";
}
