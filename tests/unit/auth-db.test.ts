import { describe, it, expect } from "vitest";
import { createSessionToken, verifySessionToken } from "@/lib/auth";

describe("Admin Session Token Integrity", () => {
  it("signs and verifies a valid admin session token", () => {
    const token = createSessionToken({
      userId: "u-1",
      email: "admin@eshkon.demo",
      name: "Demo Admin",
      role: "admin",
      mode: "demo",
    });

    const verified = verifySessionToken(token);
    expect(verified).not.toBeNull();
    expect(verified?.email).toBe("admin@eshkon.demo");
    expect(verified?.role).toBe("admin");
  });

  it("rejects tampered tokens", () => {
    const token = createSessionToken({
      userId: "u-1",
      email: "admin@eshkon.demo",
      name: "Demo Admin",
      role: "admin",
      mode: "demo",
    });
    const tampered = token.slice(0, -2) + "xx";
    expect(verifySessionToken(tampered)).toBeNull();
  });
});

