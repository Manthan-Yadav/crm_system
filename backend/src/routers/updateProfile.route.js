const express = require("express");
const UserMiddleware = require("../middleware/user.middleware");
const { updateUser, updatePassword, getMe, getAllUsers } = require("../controller/updateProfile.controller");

const UserUpdateRouter = express.Router();


UserUpdateRouter.use(UserMiddleware);

UserUpdateRouter.get("/get-user", getMe);
UserUpdateRouter.get("/all-users", getAllUsers);
UserUpdateRouter.patch("/update-user", updateUser);
UserUpdateRouter.patch("/update-password", updatePassword);

module.exports = UserUpdateRouter;


