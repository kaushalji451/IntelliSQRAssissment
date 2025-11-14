// src/routes/auth.ts
import express from 'express';
import { body, validationResult } from 'express-validator';
import jwt from 'jsonwebtoken';
import crypto from 'crypto';
import User, {IUser} from '../models/User.js';

const router: express.Router = express.Router();

// Signup
router.post(
  '/signup',
  [
    body('email').isEmail(),
    body('password').isLength({ min: 6 }),
  ],
  async (req: express.Request, res: express.Response, next: express.NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    try {
      const { email, password } = req.body;
      const user = new User({ email, password });
      await user.save();
      res.status(201).json({ message: 'User created' });
    } catch (err) {
      next(err);
    }
  }
);

// Login
router.post(
  '/login',
  async (req: express.Request, res: express.Response, next: express.NextFunction) => {
    try {
      const { email, password } = req.body;
      const user = await User.findOne({ email }) as IUser | null;
      if (!user || !(await user.comparePassword(password))) {
        return res.status(401).json({ error: 'Invalid credentials' });
      }
      const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET as string, { expiresIn: '1h' });
      res.json({ token });
    } catch (err) {
      next(err);
    }
  }
);

// Reset Password
router.post(
  '/reset-password',
  async (req: express.Request, res: express.Response, next: express.NextFunction) => {
    try {
      const { token, newPassword } = req.body;
      const user = await User.findOne({
        resetToken: token,
        resetTokenExpiry: { $gt: new Date() },
      }) as IUser | null;

      if (!user) return res.status(400).json({ error: 'Invalid or expired token' });

      user.password = newPassword;
      user.resetToken = null;
      user.resetTokenExpiry = null;
      await user.save();

      res.json({ message: 'Password reset successful' });
    } catch (err) {
      next(err);
    }
  }
);

export default router;
