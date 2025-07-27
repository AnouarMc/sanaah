// This approach may not be suitable for many use cases, especially in serverless environments
// To address this limitation, we can consider using Upstash or a similar solution

import "server-only";
import { headers } from "next/headers";

interface RateLimit {
  key: string;
  count: number;
  lastRequest: number;
}
const storage = new Map<string, RateLimit>();

type RateLimitMethod = "send-verification" | "credentials" | "verify-otp";
export const shouldRateLimit = async (method: RateLimitMethod) => {
  const key = (await getIp()) + method;
  const data = storage.get(key);
  const now = Date.now();
  const window = 60;
  const max = 5;

  if (!data) {
    storage.set(key, {
      key,
      count: 1,
      lastRequest: now,
    });
  } else {
    const timeSinceLastRequest = now - data.lastRequest;
    const windowInMs = window * 1000;
    if (timeSinceLastRequest < windowInMs && data.count >= max) {
      return { success: true };
    } else if (timeSinceLastRequest > window * 1000) {
      storage.set(key, {
        ...data,
        count: 1,
        lastRequest: now,
      });
    } else {
      storage.set(key, {
        ...data,
        count: data.count + 1,
        lastRequest: now,
      });
    }
  }
  return { success: false };
};

export async function getIp() {
  const headersList = await headers();
  const forwardedFor = headersList.get("x-forwarded-for");
  const clientIp = headersList.get("x-client-ip");

  const ip = forwardedFor?.split(",")[0].trim() || clientIp;
  return ip;
}
