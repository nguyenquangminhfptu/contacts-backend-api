const { constants } = require('../constants');

const errorHandler = (err, req, res, next) => {
  const statusCode = res.statusCode ? res.statusCode : 500;
  
  switch (statusCode) {
    case constants.VALIDATION_ERROR:
      res.status(statusCode).json({ 
        title: "Validation Failed", 
        message: err.message, 
        stackTrace: err.stack 
      });
      break;
      
    case constants.NOT_FOUND_ERROR:
      res.status(statusCode).json({ 
        title: "Not found", 
        message: err.message, 
        stackTrace: err.stack 
      });
      break;
      
    case constants.UNAUTHORIZED_ERROR:
      res.status(statusCode).json({ 
        title: "Unauthorized", 
        message: err.message, 
        stackTrace: err.stack 
      });
      break;
      
    case constants.FORBIDDEN_ERROR:
      res.status(statusCode).json({ 
        title: "Forbidden", 
        message: err.message, 
        stackTrace: err.stack 
      });
      break;
      
    case constants.INTERNAL_SERVER_ERROR:
      res.status(statusCode).json({ 
        title: "Server error", 
        message: err.message, 
        stackTrace: err.stack 
      });
      break;
      
    default:
      res.status(statusCode).json({ 
        title: "Error", 
        message: err.message, 
        stackTrace: err.stack 
      });
      break;
  }
};

module.exports = errorHandler;