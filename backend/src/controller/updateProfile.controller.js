const userModel = require("../models/user.model");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

async function updateUser(req, res) {
    try {
    const id = req.user?.id || req.user?._id; 
    const { fullName, email, phoneNo, department, avatarUrl } = req.body;

    if(!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).json({ message: "Invalid user ID" });
    }

    const IsUserExist = await userModel.findById(id);

    if(!IsUserExist) {
        return res.status(404).json({ message: "User not found" });
    }

    if(fullName) {
        IsUserExist.fullName = fullName;
    }
    if(email) {
        IsUserExist.email = email;
    }
    const phone = phoneNo || req.body.phoneNumber;
    if(phone) {
        IsUserExist.phoneNo = phone;
    }
    if(department) {
        IsUserExist.department = department;
    }
    if(avatarUrl) {
        IsUserExist.avatarUrl = avatarUrl;
    }

    const updatedUser = await IsUserExist.save();
    const userResponse = updatedUser.toObject();
    delete userResponse.password;
    userResponse.id = userResponse._id.toString();
    userResponse.phoneNumber = userResponse.phoneNo;

    res.status(200).json({ message: "User updated successfully", user: userResponse });

    }catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error while updating user" });
    }
}

async function updatePassword(req, res) {
    try {
       
        const id = req.user?.id || req.user?._id;

        const { oldPassword, newPassword } = req.body;

        if(!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ message: "Invalid user ID" });
        }

        const IsUserExist = await userModel.findById(id);

        if(!IsUserExist) {
            return res.status(404).json({ message: "User not found" });
        }

        const isPasswordValid = await bcrypt.compare(oldPassword, IsUserExist.password);

        if(!isPasswordValid) {
            return res.status(400).json({ message: "Invalid old password" });
        }

        if(newPassword.length < 6) {
            return res.status(400).json({ message: "Password must be at least 6 characters" });
        }

        const hashedPassword = await bcrypt.hash(newPassword, 10);

        IsUserExist.password = hashedPassword;

        const updatedUser = await IsUserExist.save();
        const userResponse = updatedUser.toObject();
        delete userResponse.password;
        userResponse.id = userResponse._id.toString();
        userResponse.phoneNumber = userResponse.phoneNo;

        res.status(200).json({ message: "Password updated successfully", user: userResponse });

    }catch(error) {
        console.log(error);
        res.status(500).json({ message: "Error while updating password" });
    }
}

async function getMe(req, res) {
    try {
        const id = req.user?.id || req.user?._id;

        if(!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ message: "Invalid user ID" });
        }

        const user = await userModel.findById(id).select("-password");

        if(!user) {
            return res.status(404).json({ message: "User not found" });
        }

        const userObj = user.toObject();
        userObj.id = userObj._id.toString();
        userObj.phoneNumber = userObj.phoneNo;

        res.status(200).json({ user: userObj });
    } catch(error) {
        console.error(error);
        res.status(500).json({ message: "Error fetching user profile" });
    }
}

async function getAllUsers(req, res) {
    try {
        const users = await userModel.find().select("-password").sort({ createdAt: -1 });
        res.status(200).json({ users });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error fetching all users" });
    }
}

module.exports = {
    updateUser, 
    updatePassword,
    getMe,
    getAllUsers
};



