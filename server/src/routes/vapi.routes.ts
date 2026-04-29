import { Router } from "express";
import { startCall } from "../controllers/vapi.controller.ts";
import authMiddleware from "../middleware/auth.middleware.ts";

const router = Router();

const phoneNumberId = process.env.VAPI_PHONE_NUMBER_ID?.trim();
console.log("phoneNumberId:", phoneNumberId);
console.log("phoneNumberId length:", phoneNumberId?.length);
console.log("phoneNumberId valid uuid:", /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(phoneNumberId ?? ""));

router.post("/call", authMiddleware, startCall);

export default router;