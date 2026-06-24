const bookModel = require("../models/bookModel");
const userModel = require("../models/userModel");

exports.adminGetAllUsers = async (req, res) => {
    try {
        let allUsers = await userModel.find({userType : "user"}).select('-password');
        res.status(200).json({message : "User details fetched", allUsers});
    } catch (error) {
        console.log(error);
        res.status(500).json({ message : "Something went wrong on server" });
    }
}


exports.deleteBook = async (req, res) => {
    try {
        let {id} = req.params;
        let deletedBook = await bookModel.findByIdAndDelete(id);
        res.status(200).json({ message : "Deleted Successfully" });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message : "Something went wrong on server" });
    }
}

exports.userDelete = async (req, res) => {
    try {
        let {id} = req.params;
        let deletedUser = await userModel.findByIdAndDelete(id);
        res.status(200).json({ message : "Deleted Successfully" });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message : "Something went wrong on server" });
    }
}