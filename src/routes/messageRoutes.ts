import express from 'express';
import { sendMessage, getMessages } from '../controllers/messageController';
import { protect } from '../middleware/authMiddleware';
const router = express.Router();
router.route('/').post(protect, sendMessage);
router.route('/:userId').get(protect, getMessages);
export default router;
