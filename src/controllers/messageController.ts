import { Response } from 'express';
import { AuthRequest } from '../middleware/authMiddleware';
import Message from '../models/Message';
import User from '../models/User';

export const sendMessage = async (req: AuthRequest, res: Response) => {
  try {
    const { receiverId, content } = req.body;
    const senderId = req.user._id;
    const user = await User.findById(senderId);
    if (!user?.matches.includes(receiverId)) {
      return res.status(403).json({ message: 'You can only message your matches' });
    }
    const message = await Message.create({ sender: senderId, receiver: receiverId, content });
    res.status(201).json(message);
  } catch (error) { res.status(500).json({ message: (error as Error).message }); }
};

export const getMessages = async (req: AuthRequest, res: Response) => {
  try {
    const { userId } = req.params;
    const currentUserId = req.user._id;
    const messages = await Message.find({
      $or: [{ sender: currentUserId, receiver: userId }, { sender: userId, receiver: currentUserId }]
    }).sort({ createdAt: 1 });
    res.json(messages);
  } catch (error) { res.status(500).json({ message: (error as Error).message }); }
};
