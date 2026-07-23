const express = require('express')
const mongoose = require('mongoose')
const Product = require('../models/product.model')
const User = require('../models/user.model')
const Order = require('../models/order.model')

exports.addOrder = async (req, res) => {
    try {
        const { user, products, address, phone, total } = req.body
        const orderItems = []
        const notFoundList = []
        const session = await mongoose.startSession()
        await session.startTransaction()
        for (let item of products) {
            const product = await Product.findOneAndUpdate(
                { _id: item.id, stock: { $gte: item.quantity } },
                { $inc: { stock: -item.quantity } },
                { new: true, session });
            if (!product) {
                notFoundList.push(item.id)
            } else
                orderItems.push({ product: product._id, price: product.price, quantity: item.quantity })
        }
        if (notFoundList.length > 0) {
            await session.abortTransaction()
            return res.status(400).json({ message: "one or more products not avaialble", data: notFoundList })
        }
        const actualTotal = orderItems.reduce((sum, e) => sum + e.price * e.quantity, 0)
        if (actualTotal !== total) {
            await session.abortTransaction()
            return res.status(400).json({ message: "error", data: "one or more product is out dated please refresh!" })
        }
        const order = {
            user: user,
            phone: phone,
            address: address,
            items: orderItems,
            total: actualTotal
        }

        const result = await Order.create(order, { session })
        await User.updateOne({_id:id},{ $inc: { ordersCount: 1} })
        await session.commitTransaction()
        return res.status(201).json({ message: "order placed successfully!", data: result })
    }
    catch (err) {
        res.status(500).json({ message: 'error', data: err })
    } finally {
        session.endSession()
    }
}
exports.editStatus = async (req, res) => {
    const {status,id} = req.body
    const data = await Order.findOneAndUpdate({_id:id},{status:status})
}
exports.cancelOrder = async (req, res) => {
    const userid = req.user._id
    const orderid = req.body._id
    const status = await Order.find({_id:orderid,user:userid})
    await User.updateOne({_id:id},{ $inc: { ordersCount: -1} })

    if(status=="shipped")
        return res.stauts(400).json({data:"order already shipped"})

    const data = Order.findOneAndUpdate({_id:orderid,user:userid},{status:status})

}