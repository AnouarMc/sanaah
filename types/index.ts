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

export class UnknownError extends Error {
  static type = "UnknownError";
  message = "Something went wrong. Please try again later";
}

export type DeliveryOption = "standard" | "express";

export interface CartItem {
  id: string;
  name: string;
  price: number;
  discountPrice: number;
  size: string;
  color: string;
  imageUrl: string;
  quantity: number;
  stock: number;
}

export interface CartState {
  items: CartItem[];
  delivery: DeliveryOption;
}
