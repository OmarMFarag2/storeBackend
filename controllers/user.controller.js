const User = require('../models/user.model');
const catchAsync = require('../utilites/catchAsync.utilite');

exports.createUser =(role)=>{
return async (req,res) => {
    const {name,email,password} = req.body;
    const myUser = await User.create({name,email,password,role});
    res.status(201).json({data:"created"});
}
}
exports.updateUser = async (req,res) => {
    const {address,phone} = req.body || undefined;
    const data = {}
    const id = req.user.id
    if(address)
        data.address=address
    if(phone)
        data.phone=phone
    const result= await User.findByIdAndUpdate(id,data)
    res.status(201).json({data:result});
}

exports.getUsers=catchAsync( async (req,res)=>{
    const users = await User.find().select("name email");
    res.status(200).json({message:'user list',data:users});
})