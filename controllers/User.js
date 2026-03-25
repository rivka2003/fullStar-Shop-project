import {
  getAllUsers,
  getUserById,
  createUser,
  createManyUsers,
  updateUser,
  deleteUser,
  deleteAllUsers,
  loginUser,
  changePassword,
} from "../services/UserService.js";

/* ---------- Users ---------- */

export const getAllUsersController = async (req, res) => {
  try {
    const users = await getAllUsers();
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getUserByIdController = async (req, res) => {
  try {
    const user = await getUserById(req.params.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json(user);
  } catch (err) {
    res.status(400).json({ message: "Invalid ID" });
  }
};

export const createUserController = async (req, res) => {
  try {
    const user = await createUser(req.body);
    res.status(201).json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const createManyUsersController = async (req, res) => {
  try {
    const users = await createManyUsers(req.body);
    res.status(201).json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const updateUserController = async (req, res) => {
  try {
    const user = await updateUser(req.params.id, req.body);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json(user);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

export const deleteUserController = async (req, res) => {
  try {
    const user = await deleteUser(req.params.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json(user);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

export const deleteAllUsersController = async (req, res) => {
  try {
    await deleteAllUsers();
    res.json({ message: "All users deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/* ---------- Auth ---------- */

export const loginController = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await loginUser(email, password);
    res.json(user);
  } catch (err) {
    res.status(401).json({ message: err.message });
  }
};

export const changePasswordController = async (req, res) => {
  try {
    const { oldPassword, newPassword } = req.body;

    const user = await changePassword(
      req.params.id,
      oldPassword,
      newPassword
    );

    res.json({ message: "Password updated", user });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};
