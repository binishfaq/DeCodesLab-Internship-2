const express = require('express');
require('dotenv').config();
const jwt = require('jsonwebtoken');

module.exports= function (req, res, next) { 
    const token = req.header('token');
    if(!token){
        return res.status(401).json('Token not found: Access Denied')
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        req.user= decoded.user;
        next();
    } catch (err) {
        console.error(err.message);
        return res.status(401).json({
            success: false,
            msg: 'Invalid or expired token'
        });
    }
 }