const express = require('express');
const router = express.Router();
const bcrypt = require("bcryptjs");
const jwt = require('jsonwebtoken');
const { check, validationResult } = require('express-validator')
require('dotenv').config();
const User = require("../../models/User.model")

router.get('/', async (req, res) => {
    try {
        const user = await User.findOne();
        if (!user) {
            res.status(404).json({
                success: false,
                msg: "No user found"
            })
        }
        res.status(200).json({
            success: true,
            user
        })
    } catch (err) {
        console.error(err.msg);
        res.status(500).json({
            success: false,
            msg: "Server Error"
        })
    }
})

router.post('/', [
    check('firstname', 'Firstname is Required').not().isEmpty(),
    check('lastname', 'Lastname is Required').not().isEmpty(),
    check('email', 'Email is required').isEmail(),
    check('password', 'Password must be allest 6 Character').isLength({ min: 6 }),
],
    async (req, res) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({
                msg: errors.array()
            })
        }
        const { firstname, midname, lastname, email, password, role } = req.body;
        try {
            const user = await User.findOne({ email });
            if (user) {
                return res.status(401).json({ success: false, msg: "User Already esixts.." })
            }



            const Salt = await bcrypt.genSalt(10)
            const hashedPassword = await bcrypt.hash(password, Salt)

            const newUser = new User({
                firstname, midname, lastname, email, password: hashedPassword, role
            })

            await newUser.save();


            res.status(201).json({
                success: true,
                msg: "User registered successfully",
                user: {
                    id: newUser._id,
                    firstname: newUser.firstname,
                    lastname: newUser.lastname,
                    email: newUser.email,
                    role: newUser.role
                }
            });

        } catch (error) {
            console.error(error.msg)
            res.status(500).json({ msg: "Server Error" })
        }
    })


module.exports = router;