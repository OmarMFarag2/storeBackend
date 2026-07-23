const mongoose = require('mongoose');

const subCategorySchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, 'SubCategory name is required'],
            trim: true,
            minlength: [2, 'Name must be at least 2 characters'],
            maxlength: [100, 'Name must not exceed 100 characters'],
            match: [/^[A-Za-z0-9\s&'(),.+\-_\/]{2,100}$/, 'Invalid SubCategory name']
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
module.exports = mongoose.model('SubCategory', subCategorySchema);