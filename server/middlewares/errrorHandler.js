const errorConst = require("../constErrors.js");
const errorHandler = ((req,res,err,next)=>{
    const statuscode = res.statuscode ? statuscode : 500; 
    switch(statuscode){
        case errorConst.VALIDATION_ERROR:
            res.json({title : "VALIDATION ERROR" , message : err.message , stackTrace: err.stack})
            break; 
        case errorConst.NOT_FOUND:
            res.json({title : "Not Found" , message : err.message , stackTrace: err.stack})
            break;
        case errorConst.FORBIDDEN:
            res.json({title : "Forbidden" , message : err.message , stackTrace: err.stack})
            break;
        case errorConst.UNAUTHORIZED:
            res.json({title : "Unauthorized" , message : err.message , stackTrace: err.stack})
            break;
        case errorConst.SERVER_ERROR:
            res.json({title : "Internal Server error" , message : err.message , stackTrace: err.stack})
            break;

        default:{
            res.json({title: "Unhandled Error",  message: err.message, stackTrace: err.stack})
        }
    }
});
module.exports = errorHandler;