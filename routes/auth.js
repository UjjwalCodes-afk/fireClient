// routes/auth.js
import express from 'express';
import {
  registerUser,
  loginUser,
  getUser,
  updateUser,
  deleteUser,
  sendVerificationEmail,
  resetPassword
} from '../controllers/authController.js';

const authRouter = express.Router();

authRouter.post('/register', registerUser);
authRouter.post('/login', loginUser);
authRouter.get('/user/:uid', getUser);
authRouter.put('/user/:uid', updateUser);
authRouter.delete('/user/:uid', deleteUser);
authRouter.post('/send-verification/:uid', sendVerificationEmail);
authRouter.post('/reset-password', resetPassword);

export default authRouter;
