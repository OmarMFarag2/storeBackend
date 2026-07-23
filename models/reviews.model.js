const mongoose = require('mongoose');
const reviewSchema = new mongoose.Schema(

    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User"
        }
        ,
        rating: { type: Number },
        status: {
            type: String,
            enum: ['active', 'inActive'],
            default: 'inActive',
        }

    }

)
module.exports = mongoose.model('review', reviewSchema);
