import { AppError } from "../utils/AppError";
import { logger } from "../utils/logger";

/**
 * How a sign-in code reaches the user. No SMS provider is connected yet, so
 * the code can only be written to the server log: always in development, in
 * production only when OTP_IN_LOGS is on (a private test). Otherwise sending
 * fails loudly, rather than telling the user a code is on its way when none is.
 */
export const deliverOtp = (
  phone: string,
  otp: string,
  opts: { production: boolean; inLogs: boolean },
  log: (message: string) => void = (m) => logger.info(m)
) => {
  if (!opts.production || opts.inLogs) {
    log(`OTP for ${phone}: ${otp}`);
    return;
  }
  throw new AppError("Sign-in codes can't be sent right now. Please try again later.", 503, "SMS_NOT_CONFIGURED");
};
