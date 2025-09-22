// controllers/authController.js
import { auth } from '../config/firebaseAdmin.js';

// Register new user
export const registerUser = async (req, res) => {
  try {
    const { email, password, displayName } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Email and password are required'
      });
    }

    const userRecord = await auth.createUser({
      email,
      password,
      displayName,
      emailVerified: false,
      disabled: false
    });

    res.status(201).json({
      success: true,
      message: 'User created successfully',
      user: {
        uid: userRecord.uid,
        email: userRecord.email,
        displayName: userRecord.displayName,
      }
    });
  } catch (error) {
    console.error('Registration error:', error);
    let message = 'Registration failed';
    if (error.code === 'auth/email-already-exists') message = 'Email already exists';
    else if (error.code === 'auth/invalid-email') message = 'Invalid email address';
    else if (error.code === 'auth/weak-password') message = 'Password is too weak';

    res.status(400).json({ success: false, message, error: error.message });
  }
};

// Login user
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Email and password are required'
      });
    }

    const userRecord = await auth.getUserByEmail(email);
    res.json({
      success: true,
      message: 'User verified successfully',
      user: {
        uid: userRecord.uid,
        email: userRecord.email,
        displayName: userRecord.displayName,
        emailVerified: userRecord.emailVerified
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    let message = 'Login failed';
    if (error.code === 'auth/user-not-found') message = 'User not found';

    res.status(400).json({ success: false, message, error: error.message });
  }
};

// Get user by ID
export const getUser = async (req, res) => {
  try {
    const { uid } = req.params;
    const userRecord = await auth.getUser(uid);

    res.json({
      success: true,
      user: {
        uid: userRecord.uid,
        email: userRecord.email,
        displayName: userRecord.displayName,
        emailVerified: userRecord.emailVerified,
        phoneNumber: userRecord.phoneNumber,
        createdAt: userRecord.metadata.creationTime,
        lastLogin: userRecord.metadata.lastSignInTime
      }
    });
  } catch (error) {
    console.error('Get user error:', error);
    res.status(404).json({ success: false, message: 'User not found', error: error.message });
  }
};

// Update user
export const updateUser = async (req, res) => {
  try {
    const { uid } = req.params;
    const { displayName, phoneNumber, email } = req.body;

    const updateData = {};
    if (displayName !== undefined) updateData.displayName = displayName;
    if (phoneNumber !== undefined) updateData.phoneNumber = phoneNumber;
    if (email !== undefined) updateData.email = email;

    const userRecord = await auth.updateUser(uid, updateData);

    res.json({
      success: true,
      message: 'User updated successfully',
      user: {
        uid: userRecord.uid,
        email: userRecord.email,
        displayName: userRecord.displayName,
        phoneNumber: userRecord.phoneNumber
      }
    });
  } catch (error) {
    console.error('Update user error:', error);
    res.status(400).json({ success: false, message: 'Failed to update user', error: error.message });
  }
};

// Delete user
export const deleteUser = async (req, res) => {
  try {
    const { uid } = req.params;
    await auth.deleteUser(uid);
    res.json({ success: true, message: 'User deleted successfully' });
  } catch (error) {
    console.error('Delete user error:', error);
    res.status(400).json({ success: false, message: 'Failed to delete user', error: error.message });
  }
};

// Send verification email
export const sendVerificationEmail = async (req, res) => {
  try {
    res.json({
      success: true,
      message: 'Verification email triggered (implement your email service)'
    });
  } catch (error) {
    console.error('Send verification error:', error);
    res.status(400).json({ success: false, message: 'Failed to send verification email', error: error.message });
  }
};

// Password reset
export const resetPassword = async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) return res.status(400).json({ success: false, message: 'Email is required' });

    res.json({
      success: true,
      message: 'Password reset email triggered (implement your email service)'
    });
  } catch (error) {
    console.error('Password reset error:', error);
    res.status(400).json({ success: false, message: 'Failed to reset password', error: error.message });
  }
};
