const mongoose = require('mongoose');

const categorySchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, 'Category name is required'],
            trim: true,
            unique:true,
            minlength: [2, 'Name must be at least 2 characters'],
            maxlength: [100, 'Name must not exceed 100 characters'],
            match: [/^[A-Za-z0-9\s&'(),.+\-_\/]{2,100}$/, 'Invalid Category name']
        },
        thumbnail: {
            type: String,
            required: true
        },
        isRecent: {
            type: Boolean,
            default: false
        },
        subCategory:{
            type:[mongoose.Schema.Types.ObjectId],
            ref:"SubCategory"
        },
        isDeleted: {
            type: Boolean,
            default: false
        },
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model('Category', categorySchema);