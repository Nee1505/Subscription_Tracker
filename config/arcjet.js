import arcjet, { shield, detectBot, tokenBucket } from "@arcjet/node";
import { ARCJET_KEY } from "./env.js";


const aj = arcjet({
    key: ARCJET_KEY,
    characteristics: ["ip.src"], // Track requests by IP

    rules: [
        shield({mode: "LIVE"}),

        detectBot({
            mode: "LIVE",
            allow: ["CATEGORY: SEARCH_ENGINE"],
        }),

        tokenBucket({
            mode: "LIVE",
            refillRate: 2,
            interval: 20,
            capacity: 5,
        }),
    ],
        
});

export default aj;