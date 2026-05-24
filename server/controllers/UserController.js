import User from "../models/UserModel.js"

export const create = async (req, res) => {
  try {
    const newUser = new User(req.body);
    const { email } = newUser;

    const userExist = await User.findOne({ email })

    if (userExist) {
      res.status(400).json({ message: "User already Exist" })
    }

    const savedData = await newUser.save()
    res.status(200).json(savedData);
  } catch (error) {
    res.status(500).json({ errorMessage: error.message })
  }
}

export const getUsers = async (req, res) => {
  try {
    const getAllUsers = await User.find()

    if (!getAllUsers || getAllUsers.length === 0) {
      return res.status(400).json({ message: "User data not found" });
    }
    res.status(200).json(getAllUsers);
  } catch (error) {
    res.status(500).json({ errorMessage: error.message })
  }
}

export const getUserById = async (req, res) => {
  try {
    const id = req.params.id;

    const UserExist = await User.findById(id);

    if (!UserExist) {
      res.status(400).json({ message: "User not found" })
    }
    res.status(200).json(UserExist)
  } catch (error) {
    res.status(500).json({ errorMessage: error.message })
  }
}

export const updateUser = async (req, res) => {
  try {
    const id = req.params.id;

    const UserExist = await User.findById(id);

    if (!UserExist) {
      res.status(400).json({ message: "User not found" })
    }

    const UpdatedData = await User.findByIdAndUpdate(id, req.body, {
      new: true,
    });

    res.status(200).json(UpdatedData);
  } catch (error) {
    res.status(500).json({ errorMessage: error.message })
  }
}

export const deleteUser = async (req, res) => {
  try {
    const id = req.params.id;

    const UserExist = await User.findById(id);

    if (!UserExist) {
      res.status(400).json({ message: "User not found" });
    }

    const UserDelete = await User.findByIdAndDelete(id)

    res.status(200).json({ message: "User is deleted successfully" })
  } catch (error) {
    res.status(500).json({ errorMessage: error.message })
  }
} 