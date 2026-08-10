const mongoose = require('mongoose');

const UserSchema = mongoose.Schema({
    firstname:{
        type: String,
        required: true,
    },
    midname:{
        type: String,
    },
    lastname:{
        type: String,
        required: true
    },
    email:{
        type: String,
        required: true,
        trim: true,
        lowercase: true,
        unique: true
    },
    password:{
        type: String,
        required: true
    },
    role:{
        type: String,
        enum:['user','admin'],
        default: 'user'
    }
},
{
    timestamps: true
})

module.exports= mongoose.model('User', UserSchema)