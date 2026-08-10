const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { check, validationResult } = require('express-validator');
const auth = require('../../middleware/auth')
require('dotenv').config();

const User = require('../../models/User.model');



//get user

router.get('/',auth, async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select("-password");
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


// LOGIN
router.post(
    '/',
    [
        check('email', 'Please enter a valid email')
            .isEmail(),

        check('password', 'Password must be at least 6 characters')
            .isLength({ min: 6 })
    ],

    async (req, res) => {

        // Validate request
        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            return res.status(400).json({
                errors: errors.array()
            });
        }

        const { email, password } = req.body;

        try {

            // Find user
            const user = await User.findOne({ email });

            if (!user) {
                return res.status(401).json({
                    success: false,
                    msg: 'Invalid Credentials'
                });
            }

            // Compare password
            const isMatch = await bcrypt.compare(
                password,
                user.password
            );

            if (!isMatch) {
                return res.status(401).json({
                    success: false,
                    msg: 'Invalid Credentials'
                });
            }

            // JWT payload
            const payload = {
                user: {
                    id: user._id,
                    role: user.role
                }
            };

            // Generate JWT
            jwt.sign(
                payload,
                process.env.JWT_SECRET,
                { expiresIn: '7d' },
                (err, token) => {

                    if (err) {
                        console.error(err);

                        return res.status(500).json({
                            success: false,
                            msg: 'Token generation failed'
                        });
                    }

                    return res.status(200).json({
                        success: true,
                        msg: 'User logged in successfully',
                        token,
                        role: user.role
                    });
                }
            );

        } catch (error) {

            console.error(error);

            return res.status(500).json({
                success: false,
                msg: 'Server Error'
            });
        }
    }
);


module.exports = router;