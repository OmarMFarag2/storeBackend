const User = require('../models/user.model');
const jwt = require('jsonwebtoken');
const AppError = require('../utilites/appError.utilite');

const signToken=(user)=>{
  return jwt.sign(
    {_id:user._id, name:user.name,role:user.role},
    process.env.SECRET_KEY,
   { expiresIn:process.env.JWT_EXPIRES_IN}
  )
}

exports.login= async (req,res,next) => {
    const {email,password} = req.body;
    const myUser = await User.findOne({email});
    if(!myUser){
      return  next(new AppError(`Can't find user with email: ${email}`,404))

    }
    if(! await myUser.correctPassword(password)){
 return       next(new AppError(`Wrong password`,401))
    }
    const token = signToken(myUser);
    res.status(200).json({JWT:token});
}

