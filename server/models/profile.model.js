const mongoose = require('mongoose');

const ProfileSchema = mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },
    department: {
        type: String,
        required: true,
        trim: true
    },
    position: {
        type: String,
        required: true,
        trim: true
    },
    profileImage: {
        type: String,
        default: ''
    },
    phoneNo: {
        type: String,
        required: true,
        trim: true
    },
    address: {
        type: String,
        trim: true
    },
    joiningDate: {
        type: Date,
        default: Date.now,
        required: true
    }
},
    {
        timestamps: true
    })

module.exports = mongoose.model("Profile", ProfileSchema)


