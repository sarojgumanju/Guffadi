// import { isSpoofedBot } from "@arcjet/inspect";
// import aj from "../lib/arcjet.js";

// const arcjetProtection = async (req, res, next) => {
//   try {
//     const decision = await aj.protect(req);

//     if (decision.isDenied()) {
//       if (decision.reason.isRateLimit()) {
//         return res.status(429).json({
//           success: false,
//           message: "Too many requests! Please try again later.",
//         });
//       } else if (decision.reason.isBot()) {
//         return res
//           .status(403)
//           .json({ success: false, message: "No bots allowed." });
//       } else {
//         return res.status(403).json({ success: false, message: "Forbidden" });
//       }
//     }

//     if (decision.results.some(isSpoofedBot)) {
//       return res.status(403).json({
//         success: false,
//         error: "Spoof bot detected.",
//         message: "Malicious bot acivity detected.",
//       });
//     }

//     next();
//   } catch (error) {
//     console.log("Arcjet Protection error: ", error.message);
//     next();
//   }
// };

// export default arcjetProtection;


import { isSpoofedBot } from "@arcjet/inspect";
import aj from "../lib/arcjet.js";

const arcjetProtection = async (req, res, next) => {
    try {
        const decision = await aj.protect(req);

        // console.log("========== ARCJET DEBUG ==========");
        // console.log("Denied:", decision.isDenied());
        // console.log("Reason:", decision.reason);
        // console.log("User-Agent:", req.headers["user-agent"]);

        // decision.results.forEach((result, index) => {
        //     console.log(`Rule ${index + 1}:`, result);
        // });

        // console.log("==================================");

        if (decision.isDenied()) {
            if (decision.reason.isRateLimit()) {
                return res.status(429).json({
                    success: false,
                    message: "Too many requests!",
                });
            }

            if (decision.reason.isBot()) {
                return res.status(403).json({
                    success: false,
                    message: "No bots allowed.",
                });
            }

            return res.status(403).json({
                success: false,
                message: "Forbidden",
            });
        }

        if (decision.results.some(isSpoofedBot)) {
            return res.status(403).json({
                success: false,
                message: "Spoofed bot detected.",
            });
        }

        next();

    } catch (error) {
        console.error("Arcjet Protection error:", error);
        next(error);
    }
};

export default arcjetProtection;
