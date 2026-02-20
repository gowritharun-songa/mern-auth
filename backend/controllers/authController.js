import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from "../models/userModel.js";
import transporter from "../config/nodemailer.js";


export const register = async(req, res) => {
  
  const { name, email, password } = req.body;
  
  if(!name || !email || !password) {
    return res.status(400).json({
      success: false,
      message: "Missing Details"
    });
  }
  
  try {
    // if the user is already exits;
    const existingUser = await User.findOne({email});
    if(existingUser) {
      return res.json({
        success: false,
        message: "User already exists"
      });
    }
    
    // for registering new user;
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User({
      name, email, password: hashedPassword
    });
    await user.save();
    
    
    const token = jwt.sign({id: user._id}, process.env.JWT_SECRET, {
      expiresIn: '1d'
    });
    
    res.cookie('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',
      maxAge: 7 * 24 * 60 * 60 * 1000    // 1 Day
    });
    
    // sending welcome email
    const mailOptions = {
      from: process.env.SENDER_EMAIL,
      to: email,
      subject: "Welcome to Bla bla",
      text: `Welcome to Bla bla your account has been registered with ${email}`,
    }
    
    await transporter.sendMail(mailOptions);
    
    return res.status(200).json({
      success: true,
    });
    
  } catch(error) {
    console.log(error);
    res.status(400).json({
      success: false,
      message: "Missing Details"
    })
  }
  
}

export const login = async(req, res) => {
  const { email, password } = req.body;
  if(!email || !password) {
    return res.status(400).json({
      success: false,
      message: "Email and password required"
    })
  }
  
  try {
    const user = await User.findOne({email});
    if(!user) {
      return res.status(400).json({
        success: false,
        message: "Inavalid email"
      })
    }
    
    const isMatch = await bcrypt.compare(password, user.password);
    
    if(!isMatch) {
      return res.status(400).json({
        success: false,
        message: "Inavalid password"
      })
    }
    
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: '1d'
    });
    
    res.cookie('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',
      maxAge: 7 * 24 * 60 * 60 * 1000
    });
    
    return res.json({
      success: true,
    })
    
  } catch(error) {
    console.log(error.message);
    return res.status(400).json({
      success: false,
      message: "Email and password required"
    })
    
  }
}

export const logout = async (req, res) => {
  try {
    res.clearCookie('token', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',
      maxAge: 7 * 24 * 60 * 60 * 1000
    });
    
    return res.json({
      success: true,
      message: "Logged out"
    });
  } catch(error) {
    console.log(error);
    res.json({
      success: false,
      message: error.message
    })
  }
}

// send verification OTP
export const sendVerifyOtp = async (req, res) => {
  try {
    const  userId  = req.user.id;
    
    if (!userId) {
      return res.status(400).json({
        success: false,
        message: "userId is required"
      });
    }
    
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }
    
    if (user.isAccountVerified) {
      return res.status(400).json({
        success: false,
        message: "Account already verified"
      });
    }
    
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    
    user.verificationToken = otp;
    user.verificationTokenExpires = Date.now() + 24 * 60 * 60 * 1000;
    
    await user.save();
    
    const mailOptions = {
      from: process.env.SENDER_EMAIL,
      to: user.email,
      subject: "Account verification OTP",
      text: `Your One time password is ${otp}. Verify your account using this OTP`,
    };
    
    await transporter.sendMail(mailOptions);
    
    res.status(200).json({
      success: true,
      message: "Verification OTP sent successfully"
    });
    
  } catch (error) {
    console.error('OTP Error:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// verify that email
export const verifyEmail = async(req, res) => {
  const { otp } = req.body;
  const userId = req.user.id;
  
  if(!userId || !otp) {
    return res.status(400).json({
      success: false,
      message: "Missing Details"
    });
  }
  
  try {
    const user = await User.findById(userId);
    
    if(!user) {
      return res.status(400).json({
        success: false,
        message: "User not found"
      });
    }
    
    if(user.verificationToken === " " || user.verificationToken !== otp) {
      return res.status(400).json({
        success: false,
        message: "Invalid OTP"
      });
    }
    
    if(user.verificationTokenExpires < Date.now()) {
      return res.status(400).json({
        success: false,
        message: "OTP Expired"
      });
    }
    
    user.isAccountVerified = true;
    user.verificationToken = "";
    user.verificationTokenExpires = 0;
    
    await user.save();
    
    return res.json({
      success: true,
      message: "Email verified Successfully"
    });
    
  } catch(error) {
    console.log(error);
    return res.status(400).json({
      success: false,
      message: "Missing Details",
      error: error.message
    })
  }
  
}

// check  the user is authenticated
export const isAuthenticated = async (req, res) => {
  try {
    
    return res.json({
      success: true
    });
  } catch(error) {
    res.json({
      success: false,
      message: error.message
    })
  }
}

// Send password Reset OTP
export const sendResetOtp = async (req, res) => {
  const { email } = req.body;
  
  if(!email) {
      return res.status(400).json({
        success: false,
        message: "Email is required"
      });
  }
  try {
    const user = await User.findOne({ email });
    if(!user) {
      return res.json({
        success: false,
        message: "User not found"
      });
    }
    
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    
    user.resetOtp = otp;
    user.resetOtpExpires = Date.now() + 15 * 60  * 1000;
    
    await user.save();
    
    const mailOptions = {
      from: process.env.SENDER_EMAIL,
      to: email,
      subject: "Password Reset",
      text: `Your OTP is for Password Resetting is ${otp}. Use this OTP to proceed with resetting your password`
    };
    
    await transporter.sendMail(mailOptions);
    
    return res.json({
      success: true,
      message: "OTP Sent to email ID"
    })
    
  } catch(error) {
      return res.status(400).json({
        success: false,
        message: error.message
      });
  }
  
}

// Reset user password
export const resetPassword = async (req, res) => {
  const { email, otp, newPassword } = req.body;

  if (!email || !otp || !newPassword) {
    return res.status(400).json({
      success: false,
      message: "Email, OTP and New Password are required"
    });
  }

  try {
    const user = await User.findOne({ email });

    if (!user) {
      return res.json({
        success: false,
        message: "User not found"
      });
    }

    if (user.resetOtp === "" || user.resetOtp !== otp) {
      return res.json({
        success: false,
        message: "Invalid OTP"
      });
    }

    if (user.resetOtpExpires < Date.now()) {
      return res.json({
        success: false,
        message: "OTP Expired"
      });
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);
    user.password = hashedPassword;
    user.resetOtp = "";
    user.resetOtpExpires = 0;

    await user.save();

    return res.json({
      success: true,
      message: "Password has been reset successfully"
    });

  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message
    });
  }
}