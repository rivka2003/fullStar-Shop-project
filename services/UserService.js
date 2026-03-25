import {User} from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const SALT_ROUNDS = 10;

/* ---------- Helpers (Private) ---------- */

const hashPassword = async (password) => {
  const salt = await bcrypt.genSalt(SALT_ROUNDS);
  return bcrypt.hash(password, salt);
};

const comparePasswords = async (plain, hashed) => {
  return bcrypt.compare(plain, hashed);
};

/* ---------- Queries ---------- */

export const getAllUsers = async () => {
  return User.find();
};

export const getUserById = async (id) => {
  return User.findById(id);
};

/* ---------- Commands ---------- */

export const createUser = async (userData) => {
  const hashedPassword = await hashPassword(userData.password);

  const user = new User({
    ...userData,
    password: hashedPassword,
  });

    const token = jwt.sign(
    {
      id: user._id,
      role: user.role,
      email: user.email,
    },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES }
  );
  await user.save();
  return { user, token };
};

export const createManyUsers = async (usersArray) => {
  const usersWithHashedPasswords = await Promise.all(
    usersArray.map(async (user) => ({
      ...user,
      password: await hashPassword(user.password),
    }))
  );

  return User.insertMany(usersWithHashedPasswords);
};

export const updateUser = async (id, data) => {
  return User.findByIdAndUpdate(id, data, { new: true });
};

export const deleteUser = async (id) => {
  return User.findByIdAndDelete(id);
};

export const deleteAllUsers = async () => {
  return User.deleteMany({});
};

/* ---------- Auth ---------- */

export const loginUser = async (email, password) => {
  const user = await User.findOne({ email });
  if (!user) {
    throw new Error("User not found");
  }

  const isMatch = await comparePasswords(password, user.password);
  if (!isMatch) {
    throw new Error("Invalid credentials");
  }

  const token = jwt.sign(
    {
      id: user._id,
      role: user.role,
      email: user.email,
    },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES }
  );

  return {
    token,
    user: {
      id: user._id,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      role: user.role,
    },
  };
};


export const changePassword = async (id, oldPassword, newPassword) => {
  const user = await User.findById(id);
  if (!user) {
    throw new Error("User not found");
  }

  const isMatch = await comparePasswords(oldPassword, user.password);
  if (!isMatch) {
    throw new Error("Old password incorrect");
  }

  const newHashedPassword = await hashPassword(newPassword);

  user.password = newHashedPassword;
  await user.save();

  return user;
};
