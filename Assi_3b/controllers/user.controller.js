const User = require('../model/user.model.js');

// Create and Save a new User
exports.create = async (req, res) => {
    try {
        // Validate request
        if (!req.body.email) {
            return res.status(400).send({
                message: "Email content can not be empty"
            });
        }

        // Create a User
        const user = new User({
            email: req.body.email,
            firstName: req.body.firstName || "",
            lastName: req.body.lastName || "",
            phone: req.body.phone || ""
        });

        // Save User in the database
        const data = await user.save();
        res.status(201).send(data);
    } catch (error) {
        if (error.code === 11000) {
             return res.status(400).send({
                 message: "Email already exists."
             });
        }
        res.status(500).send({
            message: error.message || "Some error occurred while creating the User."
        });
    }
};

// Retrieve and return all users from the database.
exports.findAll = async (req, res) => {
    try {
        const users = await User.find();
        res.status(200).send(users);
    } catch (error) {
        res.status(500).send({
            message: error.message || "Some error occurred while retrieving users."
        });
    }
};

// Find a single user with a userId
exports.findOne = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if (!user) {
            return res.status(404).send({
                message: "User not found with id " + req.params.id
            });
        }
        res.status(200).send(user);
    } catch (error) {
        if (error.kind === 'ObjectId') {
            return res.status(404).send({
                message: "User not found with id " + req.params.id
            });
        }
        return res.status(500).send({
            message: "Error retrieving user with id " + req.params.id
        });
    }
};

// Update a user identified by the userId in the request
exports.update = async (req, res) => {
    try {
        // Validate Request
        if(!req.body) {
            return res.status(400).send({
                message: "Data to update can not be empty!"
            });
        }

        // Find user and update it with the request body
        const user = await User.findByIdAndUpdate(req.params.id, {
            email: req.body.email,
            firstName: req.body.firstName,
            lastName: req.body.lastName,
            phone: req.body.phone
        }, { new: true });

        if (!user) {
            return res.status(404).send({
                message: "User not found with id " + req.params.id
            });
        }
        res.status(200).send(user);
    } catch (error) {
        if (error.kind === 'ObjectId') {
            return res.status(404).send({
                message: "User not found with id " + req.params.id
            });
        }
        return res.status(500).send({
            message: "Error updating user with id " + req.params.id
        });
    }
};

// Delete a user with the specified userId in the request
exports.delete = async (req, res) => {
    try {
        const user = await User.findByIdAndDelete(req.params.id);
        if (!user) {
            return res.status(404).send({
                message: "User not found with id " + req.params.id
            });
        }
        res.status(200).send({ message: "User deleted successfully!" });
    } catch (error) {
        if (error.kind === 'ObjectId' || error.name === 'NotFound') {
            return res.status(404).send({
                message: "User not found with id " + req.params.id
            });
        }
        return res.status(500).send({
            message: "Could not delete user with id " + req.params.id
        });
    }
};
