const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
     fullName: {
        type: String,
        required: true,
     } ,
     email: {
        type: String,
        required: true,
        unique: true,
     },
     phoneNo: {
        type:String,
        required: true,
        unique: true,
     },
     role : {
        type: String,
        enum: ["user", "admin" , "team_leader" , "staff"],
        default: "user",
     },


     department : {
        type: String,
        enum: ["HR", "Finance", "IT", "Marketing", "Sales", "Operations", "Executive Operations", "Customer Success", "Enterprise Sales", "General Operations", "General"],
        default: "General Operations",
     },

     avatarUrl: {
        type: String,
        default: "",
     },

     status : {
        type: String,
        enum: ["active", "inactive"],
        default: "active",
     },

     password: {
        type: String,
        required: true,
     },

     otp: {
        type: String,
        default: null,
     },
     otpExpires: {
        type: Date,
        default: null,
     },
}, { timestamps: true });


const UserModel = mongoose.model("User", userSchema);


module.exports = UserModel;



