const mongoose = require('mongoose');

const UserSchema = mongoose.Schema({
    email: {
        type: String,
        required: true,
        unique: true
    },
    firstName: String,
    lastName: String,
    phone: String
}, {
    timestamps: true
});

module.exports = mongoose.model('User', UserSchema);
