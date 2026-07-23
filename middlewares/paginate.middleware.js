module.exports = (Model) => async (req, res, next) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const skip = (page - 1) * limit;
        const sortBy = req.query.sortby || 'createdAt';
        const order = req.query.order === 'desc' ? -1 : 1;

        res.paginate = Model.find()
            .skip(skip)
            .limit(limit);

        next();
    } catch (err) {
        next(err)
    }
}