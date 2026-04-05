import { User } from "../models/user.model.js";

 const registerUser = async (req, res) => {
    try {
        const { username, password, email } = req.body;

        if (!username || !password || !email) {
            return res.status(400).json({ message: 'All fields are required' });
        }

        const existingUser = await User.findOne({ email: email.toLowerCase() });
        if (existingUser) {
            return res.status(400).json({ message: 'Email already in use' });
        }
        const newUser = await User.create({ username, password, email: email.toLowerCase() });
        res.status(201).json({ message: 'User registered successfully', userId: newUser._id, data: newUser });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: 'Email and password are required' });
        }

        const user = await User.findOne({ email: email.toLowerCase() });
        if (!user) {
            return res.status(400).json({ message: 'Invalid email or user not found' });
        }

        // Here you would normally compare the hashed password
        const isMatch = await user.comparePassword(password);
        if (!isMatch) {
            return res.status(400).json({ message: 'Invalid email or password' });
        }

        res.status(200).json({ message: 'Login successful', userId: user._id, data: user });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

const logoutUser = async (req, res) => {
    // Implement logout logic if using sessions or tokens

    const {email} = req.body;
    if (!email) {
        return res.status(400).json({ message: 'Email is required' });
    }
    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) {
        return res.status(400).json({ message: 'Invalid email or user not found' });
    }
    res.status(200).json({ message: 'Logout successful' });
}

export { registerUser, loginUser,  logoutUser };
