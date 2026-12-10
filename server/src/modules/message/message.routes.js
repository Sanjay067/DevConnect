import { Router } from "express";
import { verifyAccessToken } from "../../middlewares/verifyAccessToken.middleware.js";
import {
  getConversations,
  getConversationMessages,
  getUnreadCount,
  sendMessage,
  deleteMessage,
} from "./message.controller.js";
import { validate } from "../../middlewares/validate.middleware.js";
import {
  peerIdParamSchema,
  messageIdParamSchema,
  sendMessageBodySchema,
} from "./message.validation.js";

const router = Router();

router.get("/conversations", verifyAccessToken, getConversations);
router.get("/unread-count", verifyAccessToken, getUnreadCount);

router.get(
  "/:peerId",
  verifyAccessToken,
  validate(peerIdParamSchema, "params"),
  getConversationMessages
);

router.post(
  "/:peerId",
  verifyAccessToken,
  validate(peerIdParamSchema, "params"),
  validate(sendMessageBodySchema, "body"),
  sendMessage
);

router.delete(
  "/delete/:messageId",
  verifyAccessToken,
  validate(messageIdParamSchema, "params"),
  deleteMessage
);

export default router;
