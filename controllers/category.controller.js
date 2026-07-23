const express = require('express')
const mongoose = require('mongoose')
const Category = require('../models/category.model')
const SubCategory = require('../models/subCategory.model')

exports.addCategory = async (req, res) => {
    const { name, isRecent } = req.body
    const subCategories = JSON.parse(req.body.subCategory)
    try {
        const subCategory = await SubCategory.insertMany(subCategories)
        const thumbnail = req.file.filename
        const category = { name, isRecent, thumbnail, subCategory }
        const data = await Category.create(category)
        return res.status(200).json({ message: "added", data: data })
    }
    catch (err) {
        console.log(err)
        return res.status(400).json({ message: "error", data: "duplicate category name" })
    }

}
exports.deleteCategory = async (req, res) => {
    const id = req.query.id
    try {
        const data = await Category.updateOne({_id:id},{isDeleted:true})
        return res.status(200).json({ message: "added", data: data })
    }
    catch (err) {
        console.log(err)
        return res.status(400).json({ message: "error", data: "duplicate category name" })
    }

}
exports.updateCategory = async (req, res) => {
    const { name, isRecent, id, subCategories } = req.body
    try {
        const thumbnail = req.file.filename || null
        const category = { name, isRecent }
        await SubCategory.updateMany(subCategories)
        if (thumbnail)
            category.thumbnail = thumbnail

        const result = await Category.updateOne({ _id: id }, category)
        return res.status(200).json({ message: "added", data: result })
    }
    catch (err) {
        console.log(err)
        return res.status(400).json({ message: "error", data: "duplicate category name" })
    }

}
exports.getCategories = async (req, res) => {
    const data = await Category.find({ isDeleted: false })
        .populate({
            path: "subCategory",
            select: "name _id",
            match: { isDeleted: false }
        });
    res.status(200).json({data: data })
}


