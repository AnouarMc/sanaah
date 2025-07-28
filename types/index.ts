import { AuthError } from "next-auth";

export class InvalidToken extends AuthError {
  static type = "InvalidToken";
  message = "Invalid code.";
}

export class ExpiredToken extends AuthError {
  static type = "ExpiredToken";
  message = "This code has expired.";
}

export class SignInEmailError extends AuthError {
  static type = "SignInEmailError";
  message = "Couldn't find your account.";
}

export class SignInPasswordError extends AuthError {
  static type = "SignInPasswordError";
  message = "Invalid password.";
}

export class TooManyRequests extends AuthError {
  static type = "TooManyRequests";
  message = "Too many requests, try again later.";
}

export class UknownError extends Error {
  static type = "UknownError";
  message = "Something went wrong. Please try again later";
}
