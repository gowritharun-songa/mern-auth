import User from "../models/userModel.js";

export const getUserData = async (req, res) => {
  try {
    const userId = req.user.id;
    const user = await User.findById(userId);
    
    console.log(user);
    if (!user) {
      
      return res.status(404).send({
        success: false,
        message: "User not found"
      });
    }
    
    res.status(200).send({
      success: true,
      userData: {
        name: user.name,
        isAccountVerified: user.isAccountVerified,
      }
    });
    
  
  } catch(error) {
    return res.status(400).json({
      success: false,
      message: error.message
    })
  }
}

export default getUserData;