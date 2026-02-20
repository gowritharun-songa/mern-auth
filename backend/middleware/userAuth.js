import jwt from "jsonwebtoken";

const userAuth = async(req, res, next) => {
    const { token } = req.cookies;
    
    if(!token) {
      console.log("No token found");
      return res.status(401).json({
        success: false,
        error: 'Not Authorized Login Again',
      })
    }
    
    try {
      
      const tokenDecode = jwt.verify(token, process.env.JWT_SECRET);
      
      if( tokenDecode && tokenDecode.id ) {
        req.user = tokenDecode;
      } else {
        return res.status(401).json({
          success: false,
          message: "Invalid token",
        })
      }
      
      next();
      
    } catch(error) {
      console.log("JWT error:", error.message);
        return res.status(401).json({
          success: false,
          error: 'Not Authorized Login Again'
        });
    }
}

export default userAuth;