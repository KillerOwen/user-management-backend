const User = require('../models/user.model')

const getUsers = async (req, res, next) => {
    try{
        const Users = await User.find({});
        res.status(200).json(Users);
    }
    catch(err){
        next(err);
    }
}

const createUser = async (req, res, next) => {
    const user = req.body;
    try{
        const savedUser = await User.create(user);
        res.status(200).json({success: true, user: savedUser})
    }
    catch(err){
        next(err);
    }
}

const getUserById = async (req, res, next) => {
    const id = req.params.id;
    try{
        const userFound = await User.findById(id);
        if(userFound){
            res.status(200).json({success: true, user: userFound});
        }
        else{
            res.status(404).json({success: false, msg: "No user found for this id."})
        }
    }
    catch(err){
        next(err);
    }
}

const updateUserById = async (req, res, next) => {
    const id = req.params.id;
    const updates = req.body;
    if(!updates || Object.keys(updates).length === 0){
        res.status(400).json({success: false, msg: "No fields are being modified."})
    }

    try{
        const updatedUser = await User.findByIdAndUpdate(id, updates, {new: true, runValidators: true});
        if(updatedUser){
            res.status(200).json({success: true, user: updatedUser});
        }
        else{
            res.status(404).json({success: false, msg: "No user found for this id"});
        }
    }
    catch(err){
        next(err);
    }
}

const deleteUserbyId = async (req, res, next) => {
    const id = req.params.id;

    try{
        const deletedUser = await User.findByIdAndDelete(id);
        if(deletedUser){
            res.status(200).json({success: true, user: deletedUser});
        }
        else{
            res.status(404).json({success: false, msg: "No user found for this id"});
        }
    }
    catch(err){
        next(err);
    }
}

module.exports = {getUsers, createUser, getUserById, updateUserById, deleteUserbyId}