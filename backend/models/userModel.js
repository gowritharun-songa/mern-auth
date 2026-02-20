import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name:{
    type:String,
    required:true
  },
  email:{
    type:String,
    required:true,
    unique:true
  },
  password:{
    type:String,
    required:true,
  },
  verificationToken: {
    type: String,
    default: ""
  },
  verificationTokenExpires: {
    type: Number,
    default: 0
  },
  isAccountVerified: {
    type: Boolean,
    default: false
  },
  resetOtp: {
    type: String,
    default: ''
  },
  resetOtpExpires: {
    type: Number,
    default: 0
  }
}, {timestamps: true});

const User = mongoose.models.user ||mongoose.model('User', userSchema);
export default User;