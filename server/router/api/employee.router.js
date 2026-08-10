const express = require('express');
const router = express.Router();

const admin = require('../../middleware/admin.auth');
const auth = require('../../middleware/auth');

const User = require('../../models/User.model');
const Profile = require('../../models/profile.model')


router.post('/', auth, admin, async (req, res) => {

})