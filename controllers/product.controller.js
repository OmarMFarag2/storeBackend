const slugify = require('slugify')
const express = require('express')
const mongoose = require('mongoose')
const Product = require('../models/product.model')
const { findOne } = require('../models/user.model')

exports.addProduct = async (req, res) => {
    const { name, price, stock, isFeatured, isRecent, category, subCategory, desc } = req.body
    let slug = req.body.slug || null
    if (!slug) {
        slug = slugify(name, {
            lower: true,
            strict: true
        });
    }
    try {
        const imgs = req.files.map(file => file.filename)
        const product = { name, slug, price, stock, isFeatured, isRecent, category, subCategory, desc, imgs }
        const result = await Product.create(product)
        return res.status(200).json({ message: "added", data: result })
    }
    catch (err) {
        return res.status(400).json({ message: "error", data: "duplicate product name" })
    }

}
exports.getAllProductsByPages = async (req, res) => {
    const data = await res.paginate.populate("category", "name _id thumbnail").populate("subCategory", "name _id")
    res.status(200).json({ data: data })
}
exports.getProductBySlug = async (req, res) => {
    const slug = req.params.slug
    const data = await Product.findOne({slug:slug})
    res.status(200).json({ data: data })
}
exports.getProductsByCategory = async (req, res) => {
    const { category, subCategory } = req.query
    const match = {};

    if (category) match["category.name"] = category;
    if (subCategory) match["subCategory.name"] = subCategory;
    
    const data = await Product.aggregate([
        { $match: match },
        {
            $lookup: {
                from: "categories",
                localField: "category",
                foreignField: "_id",
                as: "category"
            }
        },
        { $unwind: "$category" },

        {
            $lookup: {
                from: "subcategories",
                localField: "subCategory",
                foreignField: "_id",
                as: "subCategory"
            }
        },
        { $unwind: "$subCategory" }

    ]);

    return res.status(200).json({ data: data })
}