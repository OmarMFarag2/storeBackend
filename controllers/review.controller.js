const Review = require("../models/reviews.model")

exports.getReviews = async (req, res) => {
    const reviews = await Review.find({ status:"active" }).populate("user")

    if (!cart) {
        return res.status(404).json({ message: 'cart not found for this user', data: null });
    }

    res.status(200).json({ message: 'cart retrieved', data: cart });
};

exports.addReviews = async (req, res) => {
    const {rating,desc} = req.body
    
    const reviews = await Review.find({ status:"active" }).populate("user")

    if (!cart) {
        return res.status(404).json({ message: 'cart not found for this user', data: null });
    }

    res.status(200).json({ message: 'cart retrieved', data: cart });
};