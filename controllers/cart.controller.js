const Cart = require('../models/cart.model');
const Product = require('../models/product.model');

exports.getCart = async (req, res) => {
    const userId = req.params.user

    const cart = await Cart.findOne({ user: userId }).populate('items.product');

    if (!cart) {
        return res.status(404).json({ message: 'cart not found for this user', data: null });
    }

    res.status(200).json({ message: 'cart retrieved', data: cart });
};

exports.saveCart = async (req, res) => {
    const userId = req.user._id;
    const { items } = req.body;

    if (items?.length) {
        const productIds = items.map(item => item.product);
        const foundProducts = await Product.find({ _id: { $in: productIds } });
        if (foundProducts.length !== productIds.length) {
            return res.status(400).json({ error: 'one or more products in the cart are invalid' });
        }
    }

    const cart = await Cart.findOneAndUpdate(
        { user: userId },
        { items: items },
        { new: true,upsert: true, }
    ).populate('items.product');

    res.status(200).json({ data: cart });
};