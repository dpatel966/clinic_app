const express = require('express')
const router = express.Router()
const adminModel = require('../models/AdminModel')
const jwt = require('../middleware/authentication/jwtAuth')
const { generateAccessToken } = require('../middleware/authentication/jwtAuth')

router.post('/register', async (req, res) => {
  let admin = req.body
  try {
    let data = await adminModel.AdminRegister(admin)
    res.status(200).send({
      message: 'admin saved !',
      adminid: data.insertId,
      admin: req.body
    })
  } catch (error) {
    res.status(500).send({
      message: error.message || 'some error occurred'
    })
  }
})

router.post('/login', async (req, res) => {
  let email = req.body.email
  let password = req.body.password
  try {
    let data = await adminModel.AdminLogin(email, password)
    if (email && password) {
      if (data.length > 0) {
        var token = jwt.generateAccessToken(data[0].adminid)
        console.log(data[0].name)
        res.status(200).send({
          message: 'admin login',
          adminid: data[0].adminid,
          name: data[0].name,
          email: req.body.email,
          token: token
        })
      } else {
        res.send((message = 'Incorrect  AdminName / Password'))
      }
    }
  } catch (error) {
    res.status(500).send({
      message: error.message || 'Admin Login Failed'
    })
  }
})

module.exports = router
