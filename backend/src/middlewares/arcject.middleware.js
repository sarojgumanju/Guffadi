import { isSpoofedBot } from "@arcjet/inspect";
import aj from "../lib/arcjet.js";

const arcjetProtection = async (req, res, next) => {
  try {
    const decision = await aj.protect(req);

    if (decision.isDenied()) {
      if (decision.reason.isRateLimit()) {
        return res.status(429).json({
          success: false,
          message: "Too many requests! Please try again later.",
        });
      } else if (decision.reason.isBot()) {
        return res
          .status(403)
          .json({ success: false, message: "No bots allowed." });
      } else {
        return res.status(403).json({ success: false, message: "Forbidden" });
      }
    }

    if (decision.results.some(isSpoofedBot)) {
      return res.status(403).json({
        success: false,
        error: "Spoof bot detected.",
        message: "Malicious bot acivity detected.",
      });
    }

    next();
  } catch (error) {
    console.log("Arcjet Protection error: ", error.message);
    next();
  }
};

export default arcjetProtection;
