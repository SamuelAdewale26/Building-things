import { Response } from 'express';
import { AuthRequest } from '../middleware/authMiddleware';
import User from '../models/User';

export const getUserProfile = async (req: AuthRequest, res: Response) => {
  try {
    const user = await User.findById(req.user._id);
    if (user) { res.json(user); } else { res.status(404).json({ message: 'User not found' }); }
  } catch (error) { res.status(500).json({ message: (error as Error).message }); }
};

export const updateUserProfile = async (req: AuthRequest, res: Response) => {
  try {
    const user = await User.findById(req.user._id);
    if (user) {
      user.name = req.body.name || user.name;
      user.email = req.body.email || user.email;
      user.age = req.body.age || user.age;
      user.bio = req.body.bio || user.bio;
      user.gender = req.body.gender || user.gender;
      if (req.body.location) {
        user.location.state = req.body.location.state || user.location.state;
        user.location.lga = req.body.location.lga || user.location.lga;
      }
      const updatedUser = await user.save();
      res.json(updatedUser);
    } else { res.status(404).json({ message: 'User not found' }); }
  } catch (error) { res.status(500).json({ message: (error as Error).message }); }
};

export const getUsers = async (req: AuthRequest, res: Response) => {
  try {
    const currentUser = await User.findById(req.user._id);
    const filter: any = { _id: { $ne: req.user._id } };
    if (currentUser?.gender === 'male') { filter.gender = 'female'; }
    else if (currentUser?.gender === 'female') { filter.gender = 'male'; }
    const users = await User.find(filter);
    res.json(users);
  } catch (error) { res.status(500).json({ message: (error as Error).message }); }
};

export const likeUser = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const currentUser = await User.findById(req.user._id);
    const likedUser = await User.findById(id);
    if (!likedUser) { return res.status(404).json({ message: 'User not found' }); }
    if (currentUser?.likes.includes(likedUser._id as any)) {
      return res.status(400).json({ message: 'User already liked' });
    }
    currentUser?.likes.push(likedUser._id as any);
    let isMatch = false;
    if (likedUser.likes.includes(currentUser?._id as any)) {
      isMatch = true;
      currentUser?.matches.push(likedUser._id as any);
      likedUser.matches.push(currentUser?._id as any);
      await likedUser.save();
    }
    await currentUser?.save();
    res.json({ message: isMatch ? 'It is a Match!' : 'User liked', isMatch });
  } catch (error) { res.status(500).json({ message: (error as Error).message }); }
};
