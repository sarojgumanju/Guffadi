import arcjet, { shield, detectBot, tokenBucket, slidingWindow } from "@arcjet/node";
import config from "../config/config.js";

const aj = arcjet({
  // Get your actor key from https://console.arcjet.com and set it as an environment
  // variable rather than hard coding.
  key: config.arcjetKey,
  rules: [
    // Shield protects your app from common attacks such as SQL injection
    shield({ mode: "DRY_RUN" }),
    // Create a bot detection rule
    detectBot({
      mode: "LIVE", // Blocks requests. Use "DRY_RUN" to log only
      // Block all bots except the following
      allow: [
        "CATEGORY:SEARCH_ENGINE", "POSTMAN", "CATEGORY:MONITOR",// Google, Bing, etc
        // Uncomment to allow these other common bot categories
        // See the full list at https://arcjet.com/bot-list
        //"CATEGORY:MONITOR", // Uptime monitoring services
        //"CATEGORY:PREVIEW", // Link previews such as Slack, Discord
      ],
    }),
    // Create a token bucket rate limit. Other algorithms are supported.
    // tokenBucket({
    //   mode: "LIVE",
    //   // Tracked by IP address by default, but this can be customized
    //   // See https://docs.arcjet.com/fingerprints
    //   //characteristics: ["ip.src"],
    //   refillRate: 5, // Refill 5 tokens per interval
    //   interval: 10, // Refill every 10 seconds
    //   capacity: 10, // Bucket capacity of 10 tokens
    // }),

    slidingWindow({
        mode: "LIVE",
        max: 100, // 100 requests
        interval: 60 // per minute
    })
  ],
});

export default  aj;
