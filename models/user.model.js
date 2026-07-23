const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, 'Username is required'],
            trim: true,
            minlength: [2, 'Name must be at least 2 characters'],
            maxlength: [100, 'Name must not exceed 100 characters'],
            match: [/^[A-Za-z0-9\s&'(),.+\-_\/]{2,100}$/, 'Invalid username']
        },

        email: {
            type: String,
            required: [true, 'Email is required'],
            trim: true,
            lowercase: true,
            unique: true, match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Please enter a valid email address']
        },
        password: {
            type: String,
            required: true
        },
        role: {
            type: String,
            enum: ['user', 'admin'],
            default: 'user'
        },
        phone: {
            type: [String],
            trim: true,
            match: [/^(?:\+20|0)?1[0125]\d{8}$/]
        },
        address: {
            type: [String],
            trim: true,
            minlength: [5, 'Address must be at least 5 characters'],
            maxlength: [200, 'Address cannot exceed 200 characters'],
            match: [/^[A-Za-z0-9\s,.\-#/()]+$/]
        },
        ordersCount:{
            type:Number,
            default:0
        }
    },
    {
        timestamps: true
    }
);
userSchema.pre('save',async function(next) {
 if(this.isModified('password')){
 this.password = await bcrypt.hash(this.password,12);
 }
})
userSchema.methods.correctPassword= async function (inputPassword) {
    return await bcrypt.compare(inputPassword,this.password);
}
module.exports = mongoose.model('User', userSchema);