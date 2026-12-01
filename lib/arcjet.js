import arcjet, { slidingWindow } from "@arcjet/next";

export const DAILY_TRANSACTION_LIMIT = 60;

const aj = process.env.ARCJET_KEY
  ? arcjet({
      key: process.env.ARCJET_KEY,
      characteristics: ["userId"], // Track per authenticated Clerk user
      rules: [
        // Allow up to 60 transactions per user per 24-hour rolling window
        slidingWindow({
          mode: "LIVE",
          interval: "1d",
          max: DAILY_TRANSACTION_LIMIT,
        }),
      ],
    })
  : null;

export default aj;
