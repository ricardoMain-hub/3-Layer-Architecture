import { registUserService } from "../services/user-service.js";

export const getAllUsers = (req, res) => {
  res.json({ message: "Hello World" });
};

export const registerUser = async (req, res) => {
  try {
    const result = await registUserService(req.body);
    res.status(201).json({
      data: result,
    });
  } catch (error) {
    res.status(400).json({
      errors: error.message,
    });
  }
};
