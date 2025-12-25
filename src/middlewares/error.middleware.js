const errorHandler = (err, req, res, next) => {
    if(err.name === "CastError"){
        res.status(400).json({success: false, msg: "The id provided is not valid. Please enter a valid id."})
    }
    else if(err.name === "ValidationError"){
        res.status(400).json({success: false, msg: `User validation failed: Field '${err.errors.name.path}' is required.`})
    }
    else if(err.isImmutableError === false){
        res.status(400).json({success: false, msg: `Field ${err.path} is not one of the acceptable fields.`})
    }
    else if(err.code === 11000){
        const key = Object.keys(err.keyValue)[0];
        res.status(400).json({success: false, msg: `Duplicate key found: '${key}' has to be unique`})
    }
    else{
        res.status(500).json({msg: "Could not get users"})
    }
}

module.exports = {errorHandler}