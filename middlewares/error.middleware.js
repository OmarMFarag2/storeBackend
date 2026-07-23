const logger = require('../utilites/logger.utilite')

module.exports =  (err,req,res,next)=>{
    err.statusCode = err.statusCode || 500;
    err.status = err.status || 'error'

logger.error(`Error | ${req.method} ${req.originalUrl} | user: ${req.user?._id} : ${err.message}`,{
    stack:err.stack,
    statusCode:err.statusCode,
   
})

    if(process.env.NODE_ENV == 'development'){
        return res.status(err.statusCode).json({
            status:err.status,
            error:err,
            message:err.message,
            stack : err.stack
        })
    }else{
        if(err.isOperational){
        return res.status(err.statusCode).json({
              status:err.status,
            message:err.message
        })

        }
         return res.status(err.statusCode).json({
              status:err.status,
            message:'something went wrong'
        })

    }

}