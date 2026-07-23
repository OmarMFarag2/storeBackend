const dotEnv= require('dotenv');
dotEnv.config();
const path = require('path');
const express = require('express');
const app = express();
const corsMiddleware = require('./middlewares/cors.middleware');
app.use(corsMiddleware);

const port = process.env.PORT;
const {connectDb} = require('./config/db.config');
connectDb();
app.use(express.json());
app.use('/uploads',express.static(path.join(__dirname,'uploads')));


app.use('/api/v1/user',require('./routes/user.route'));
app.use('/api/v1/auth',require('./routes/auth.route'));
// app.use('/api/v1/product',require('./routes/product.route'));
// app.use('/api/v1/purchase',require('./routes/purchases.route'));
app.use('/api/v1/admin',require('./routes/user.route'));
app.use('/api/v1/order',require('./routes/order.route'));
app.use('/api/v1/product',require('./routes/product.route'));
app.use('/api/v1/category',require('./routes/category.route'));
app.use('/api/v1/cart',require('./routes/cart.route'));
app.use('/api/v1/',require('./routes/auth.route'));


// const errorHandler = require('./middleware/errorHandelar.middleware');
// const AppError = require('./utilites/appError.utilite');

// app.use((req,res,next)=>{
//     next(new AppError(`Can't find ${req.originalUrl} on this server`,404))
// })

// app.use(errorHandler);

app.listen(port,_=> console.log(`server started at port:${port}`));