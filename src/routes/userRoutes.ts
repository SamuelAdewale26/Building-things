import express from 'express';
import { getUserProfile, updateUserProfile, getUsers, likeUser } from '../controllers/userController';
import { protect } from '../middleware/authMiddleware';
const router = express.Router();
router.route('/profile').get(protect, getUserProfile).put(protect, updateUserProfile);
router.route('/').get(protect, getUsers);
router.route('/:id/like').post(protect, likeUser);
export default router;
