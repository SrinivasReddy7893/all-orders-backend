import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { deliverOtp } from "./otpDelivery";

describe("deliverOtp", () => {
  it("logs the code in development", () => {
    const lines: string[] = [];
    deliverOtp("+911", "123456", { production: false, inLogs: false }, (m) => lines.push(m));
    assert.deepEqual(lines, ["OTP for +911: 123456"]);
  });

  it("logs the code in production only when the test flag is on", () => {
    const lines: string[] = [];
    deliverOtp("+911", "123456", { production: true, inLogs: true }, (m) => lines.push(m));
    assert.equal(lines.length, 1);
  });

  it("refuses in production with no provider and no flag, and never logs the code", () => {
    const lines: string[] = [];
    assert.throws(
      () => deliverOtp("+911", "123456", { production: true, inLogs: false }, (m) => lines.push(m)),
      { errorCode: "SMS_NOT_CONFIGURED", statusCode: 503 }
    );
    assert.deepEqual(lines, []);
  });
});
