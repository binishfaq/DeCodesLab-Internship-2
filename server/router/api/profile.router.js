const express = require('express');
const { check, validationResult } = require('express-validator');
const router = express.Router();
const auth = require('../../middleware/auth');
const Profile = require('../../models/profile.model');

router.get('/', auth, async (req, res) => {

    try {
        const profile = await Profile.findOne({ user: req.user.id }).populate('user', '-password');
        if (!profile) {
            return res.status(404).json({ success: false, msg: "No Profile Found for this user" })
        }
        res.status(200).json({ success: true, profile })
    } catch (err) {
        console.error(err.msg);
        res.status(500).json({ success: false, msg: "server error" })
    }
});


router.post('/', [auth, [
    check('department', 'Department is Required').not().isEmpty(),
    check('position', 'Position is Required').not().isEmpty(),
    check('joiningDate', 'joiningDate is Required').not().isEmpty()
]], async (req, res) => {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
        return res.status(400).json({ success: false, msg: errors.array() })
    }
    const { department, position, address, phoneNo, joiningDate, profileImage } = req.body;
    try {
        const existingProfile = await Profile.findOne({ user: req.user.id });
        if (existingProfile) {
            return res.status(400).json({ success: false, msg: "Profile already Exists" })
        }

        const profile = new Profile({ user: req.user.id, department, position, address, phoneNo, joiningDate, profileImage })

        await profile.save();
        res.status(200).json({ success: true, msg: "Profile created Successfully", profile })
    } catch (err) {
        console.error(err.msg);
        res.status(500).json({ success: false, msg: "server error" })
    }
});


router.put('/', [auth, [
    check('department')
        .optional()
        .notEmpty()
        .withMessage('Department cannot be empty'),

    check('position')
        .optional()
        .notEmpty()
        .withMessage('Position cannot be empty'),

    check('joiningDate')
        .optional()
        .notEmpty()
        .withMessage('Joining date cannot be empty')
]],
    async (req, res) => {
        const errors = validationResult(req)
        if (!errors.isEmpty()) {
            return res.status(400).json({ success: false, msg: errors.array() })
        }
        const { department, position, address, phoneNo, joiningDate, profileImage } = req.body;
        try {
            const existingProfile = await Profile.findOne({ user: req.user.id });
            if (!existingProfile) {
                return res.status(400).json({ success: false, msg: "Profile not found" })
            }
            if (department) existingProfile.department = department;
            if (position) existingProfile.position = position;
            if (address) existingProfile.address = address;
            if (phoneNo) existingProfile.phoneNo = phoneNo;
            if (profileImage) existingProfile.profileImage = profileImage;
            if (joiningDate) existingProfile.joiningDate = joiningDate;

            await existingProfile.save();
            res.status(200).json({ success: true, msg: "Profile updated Successfully", profile: existingProfile })

        } catch (err) {
            console.error(err.msg);
            res.status(500).json({ success: false, msg: "server error" })
        }
    });


    //delete profile
    router.delete('/', auth,async (req, res) => {
        try {
            const profile = await Profile.findOneAndDelete({ user: req.user.id });
            if (!profile) {
                return res.status(400).json({ success: false, msg: "Profile not found" })
            }

            res.status(200).json({ success: true, msg: "Profile deleted Successfully"})

        } catch (err) {
            console.error(err.msg);
            res.status(500).json({ success: false, msg: "server error" })
        }
    });

module.exports = router;