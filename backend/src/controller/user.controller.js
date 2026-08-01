const UserModel = require("../models/user.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { uploadToQueue } = require("../broker/broker");

async function login(req, res) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const user = await UserModel.findOne({ email });

    if (!user) {
      return res.status(400).json({ message: "User does not exist" });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return res.status(400).json({ message: "Invalid password" });
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_TOKEN, {
      expiresIn: "7d",
    });

    res.cookie("token", token, {
      httpOnly: true,
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    // Dispatch email notification via RabbitMQ / Broker
    uploadToQueue("LOGIN_USER", {
      email: user.email,
      fullName: user.fullName,
    });

    const userResponse = user.toObject();
    delete userResponse.password;
    userResponse.id = userResponse._id.toString();
    userResponse.phoneNumber = userResponse.phoneNo;

    res.status(200).json({ message: "User logged in successfully", user: userResponse });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ message: "Error while Login" });
  }
}

async function register(req, res) {
  try {
    const { fullName, email, phoneNo, password } = req.body;

    if (!fullName || !email || !phoneNo || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const user = await UserModel.findOne({ email });

    if (user) {
      return res.status(400).json({ message: "User already exists" });
    }

    if (password.length < 6) {
      return res
        .status(400)
        .json({ message: "Password must be at least 6 characters" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const Newuser = await UserModel.create({
      fullName,
      email,
      phoneNo,
      password: hashedPassword,
    });

    const token = jwt.sign({ id: Newuser._id }, process.env.JWT_TOKEN, {
      expiresIn: "7d",
    });

    res.cookie("token", token, {
      httpOnly: true,
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    const newUserResponse = Newuser.toObject();
    delete newUserResponse.password;
    newUserResponse.id = newUserResponse._id.toString();
    newUserResponse.phoneNumber = newUserResponse.phoneNo;

    res.status(201).json({ message: "User registered successfully", user: newUserResponse });
  } catch (error) {
    console.error("Register error:", error);
    res.status(500).json({ message: "Error while Register" });
  }
}

// Request OTP for password reset
async function forgetPassword(req, res) {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ message: "Email is required" });
    }

    const user = await UserModel.findOne({ email });

    if (!user) {
      return res.status(400).json({ message: "User with this email does not exist" });
    }

    // Generate 6-digit OTP code
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const otpExpires = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes expiry

    user.otp = otp;
    user.otpExpires = otpExpires;
    await user.save();

    // Dispatch OTP email via RabbitMQ broker
    uploadToQueue("FORGOT_PASSWORD", {
      email: user.email,
      fullName: user.fullName,
      otp,
    });

    res.status(200).json({
      message: `6-digit OTP sent to your registered email (${email})`,
      email: user.email,
    });
  } catch (error) {
    console.error("Forget password error:", error);
    res.status(500).json({ message: "Error sending OTP for password reset" });
  }
}

// Verify 6-digit OTP
async function verifyOtp(req, res) {
  try {
    const { email, otp } = req.body;

    if (!email || !otp) {
      return res.status(400).json({ message: "Email and OTP code are required" });
    }

    const user = await UserModel.findOne({ email });

    if (!user) {
      return res.status(400).json({ message: "User does not exist" });
    }

    if (!user.otp || user.otp !== otp) {
      return res.status(400).json({ message: "Invalid OTP code" });
    }

    if (!user.otpExpires || new Date() > user.otpExpires) {
      return res.status(400).json({ message: "OTP code has expired. Please request a new code." });
    }

    res.status(200).json({
      message: "OTP code verified successfully. Proceed to reset password.",
      email: user.email,
    });
  } catch (error) {
    console.error("Verify OTP error:", error);
    res.status(500).json({ message: "Error verifying OTP" });
  }
}

// Reset password with verified OTP
async function resetPassword(req, res) {
  try {
    const { email, otp, newPassword } = req.body;

    if (!email || !newPassword) {
      return res.status(400).json({ message: "Email and new password are required" });
    }

    const user = await UserModel.findOne({ email });

    if (!user) {
      return res.status(400).json({ message: "User does not exist" });
    }

    // Verify OTP if provided
    if (otp && (!user.otp || user.otp !== otp)) {
      return res.status(400).json({ message: "Invalid OTP code" });
    }

    if (newPassword.length < 6) {
      return res.status(400).json({ message: "Password must be at least 6 characters" });
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);

    user.password = hashedPassword;
    user.otp = null;
    user.otpExpires = null;
    await user.save();

    // Dispatch Password Reset Success email via Broker
    uploadToQueue("RESET_PASSWORD", {
      email: user.email,
      fullName: user.fullName,
    });

    res.status(200).json({ message: "Password reset successfully. You can now login with your new password." });
  } catch (error) {
    console.error("Reset password error:", error);
    res.status(500).json({ message: "Error while resetting password" });
  }
}

async function logout(req, res) {
  const token = req.cookies.token;

  if (!token) {
    return res.status(400).json({ message: "User is not logged in" });
  }

  res.clearCookie("token");
  res.status(200).json({ message: "User logged out successfully" });
}

module.exports = {
  login,
  register,
  logout,
  forgetPassword,
  verifyOtp,
  resetPassword,
};
