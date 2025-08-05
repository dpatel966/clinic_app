const express = require('express');
const router = express.Router();
const jwt = require('../middleware/authentication/jwtAuth');
const axios = require('axios');
const cors = require('cors');
const nodemailer = require('nodemailer');
const userModel = require('../models/UserModel');
const userValidation = require('../middleware/joivalidations/uservalidate');
const {
  generateAccessToken,
} = require('../middleware/authentication/jwtAuth.js');

// running reegistration

// router.post('/register', (request, response) => {
//   let user = request.body;

//   userModel.findUserByEmailOrMobile(user.email, user.contact, (result) => {
//     if (result.status && result.data.length > 0) {
//       const existingUser = result.data[0];

//       if (existingUser.email === user.email) {
//         response.send({
//           message: 'Email already exists. Please try a different email.'
//         });
//       } else if (existingUser.contact === user.contact) {
//         response.send({
//           message: 'Mobile number already exists. Please try a different number.'
//         }
//         );
//       }
//     } else {
//       userModel.RegisterUser(user, (registerResult) => {
//         if (registerResult.status) {


//           response.status(200).send({
//             message: 'Your registration is successful and an email verification link has been sent to your email.',
//             userId: registerResult.data.insertId,
//             user: user,
//           });
//         } else {
//           response.status(500).send({
//             message: 'Failed to register user',
//           });
//         }
//       });
//     }
//   });
// });


router.post('/register', (request, response) => {
  let user = request.body;

  userModel.findUserByEmailOrMobile(user.email, user.contact, (result) => {
    if (result.status && result.data.length > 0) {
      const existingUser = result.data[0];

      if (existingUser.email === user.email) {
        response.send({
          message: 'Email already exists. Please try a different email.'
        });
      } else if (existingUser.contact === user.contact) {
        response.send({
          message: 'Mobile number already exists. Please try a different number.'
        });
      }
    } else {
      function generateVerificationCode() {
        const characters = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
        let verificationCode = '';
        const codeLength = 10;

        for (let i = 0; i < codeLength; i++) {
          const index = Math.floor(Math.random() * characters.length);
          verificationCode += characters[index];
        }

        return verificationCode;
      }

      const verificationCode = generateVerificationCode();
      user.vcode = verificationCode;

      userModel.RegisterUser(user, (registerResult) => {
        if (registerResult.status) {
          const userId = registerResult.data.insertId;

          const mailData = {
            user: user,
            userId: userId,
            verificationCode: verificationCode
          };

          axios.post('https://www.gaacindore.edu.in/mailer/skilltest-register.php', mailData)
            .then(() => {
              response.status(200).send({
                message: 'Your registration is successful and an email verification link has been sent to your email.',
                userId: userId,
                user: user,
                verificationCode: verificationCode
              });
            })
            .catch((error) => {
              response.status(500).send({
                message: 'Failed to send registration email.',
                error: error.message
              });
            });
        } else {
          response.status(500).send({
            message: 'Failed to register user',
          });
        }
      });
    }
  });
});


router.post('/student/register', (request, response) => {
  let user = request.body;

  userModel.findUserByEmailOrMobile(user.email, user.contact, (result) => {
    if (result.status && result.data.length > 0) {
      const existingUser = result.data[0];

      if (existingUser.email === user.email) {
        response.send({
          message: 'Email already exists. Please try a different email.'
        });
      } else if (existingUser.contact === user.contact) {
        response.send({
          message: 'Mobile number already exists. Please try a different number.'
        });
      }
    } else {
      function generateVerificationCode() {
        const characters = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
        let verificationCode = '';
        const codeLength = 10;

        for (let i = 0; i < codeLength; i++) {
          const index = Math.floor(Math.random() * characters.length);
          verificationCode += characters[index];
        }

        return verificationCode;
      }

      const verificationCode = generateVerificationCode();
      user.vcode = verificationCode;

      userModel.RegisterUser(user, (registerResult) => {
        if (registerResult.status) {
          const userId = registerResult.data.insertId;


          response.status(200).send({
            message: 'Your registration is successful. You can now login with your credentials.',
            userId: userId,
            user: user,

          });
        } else {
          response.status(500).send({
            message: 'Failed to register user',
          });
        }
      });
    }
  });
});


// router.post('/register', (request, response) => {
//   let user = request.body;

//   userModel.findUserByEmailOrMobile(user.email, user.contact, (result) => {
//     if (result.status && result.data.length > 0) {
//       const existingUser = result.data[0];

//       if (existingUser.email === user.email) {
//         response.send({
//           message: 'Email already exists. Please try a different email.'
//         });
//       } else if (existingUser.contact === user.contact) {
//         response.send({
//           message: 'Mobile number already exists. Please try a different number.'
//         });
//       }
//     } else {
//       const verificationCode = generateVerificationCode();

//       user.vcode = verificationCode; // Add the verification code to the user object

//       userModel.RegisterUser(user, (registerResult) => {
//         if (registerResult.status) {
//           const userId = registerResult.data.insertId;

//           response.status(200).send({
//             message: 'Your registration is successful and an email verification link has been sent to your email.',
//             userId: userId,
//             user: user,
//             verificationCode: verificationCode
//           });
//         } else {
//           response.status(500).send({
//             message: 'Failed to register user',
//           });
//         }
//       });
//     }
//   });
// });

router.post('/login', (request, response) => {
  let email = request.body.email;
  let password = request.body.password;
  try {
    // const value = await userValidation.validateUserLogin (user);
    // console.log ('==========================================' + value);
    userModel.LoginUser(email, password, (data) => {
      console.log('data is', data);
      if (data.status) {
        var token = jwt.generateAccessToken(data.data.userid);
        response.status(200).send({
          message: ' login successfully',
          id: data.data.userid,
          name: data.data.name,
          email: request.body.email,
          token: token,
          role: data.data.role,
          email_verified: data.data.email_verified
        });
      } else {
        response.send((message = 'Incorrect Username and/or Password!'));
      }
    })
  } catch (err) {
    // console.log(error);
    response.status(500).send({
      message: err.message || 'login failed.',
    });
  }

});

router.get("/user/list", async (request, response) => {
  try {
    await userModel.getAllUser((data) => {

      response.status(200).send({
        message: "User's List",
        user: data,
      });
    });
  } catch (error) {
    response.status(500).send({
      message: error.message || "Some error occurered while retrieving user",
    });
  }
});

router.post("/user", (request, response) => {
  const email = request.body.email; // Get the email from the request body

  userModel.findUserByEmail(email, (result) => {
    if (result.status) {
      const data = result.data;

      if (data.length === 0) {
        response.status(404).json({
          status: false,
          message: 'User not found with the provided email.'
        });
      } else {
        const user = data[0];

        response.status(200).json({
          status: true,
          message: 'User found.',
          user
        });
      }
    } else {
      response.status(500).json({
        status: false,
        message: result.msg
      });
    }
  });
});


router.get("/userbycontact/:contact", async (request, response) => {
  const contact = request.params.contact;

  try {
    const data = await new Promise((resolve, reject) => {
      userModel.findUserByMobile(contact, (result) => {
        if (result.status) {
          resolve(result.data);
        } else {
          reject(result.msg);
        }
      });
    });

    if (data.length === 0) {
      response.status(404).json({
        status: false,
        message: 'User not found with the provided contact.'
      });
    } else {
      const user = data[0]; // Assuming there is only one user with the provided contact

      response.status(200).json({
        status: true,
        message: 'User found.',
        user
      });
    }
  } catch (error) {
    response.status(500).json({
      status: false,
      message: error
    });
  }
});

router.delete("/delete/:userid", (request, response) => {
  const userid = request.params.userid;
  console.log(userid)

  // Check if courseId is provided
  if (!userid) {
    response.status(400).json({
      status: false,
      message: "Please provide a userID."
    });
    return;
  }
  userModel.deleteUser(userid, (result) => {
    if (result.status) {
      response.status(200).json({
        status: true,
        message: result.message, userid

      });
    } else {
      response.status(500).json({
        status: false,
        message: result.msg
      });
    }
  });
});

// router.js
router.put('/users/update/:userid', (req, res) => {
  const userid = req.params.userid;
  const { email, name, education, contact } = req.body;

  // Check if userid and user details are provided
  if (!userid || (!email && !name && !education && !contact)) {
    res.status(400).json({
      status: false,
      message: "Please provide a userid and at least one user detail to update."
    });
    return;
  }

  const updatedUser = {
    email,
    name,
    education,
    contact
  };

  userModel.updateUser(updatedUser, userid, (result) => {
    if (result.status) {
      res.status(200).json({
        status: true,
        data: result.data,
        message: "User details updated successfully."
      });
    } else {
      res.status(500).json({
        status: false,
        message: result.msg
      });
    }
  });
});


// Route to update user details
router.put('/users/update/:userid', (req, res) => {
  const userid = req.params.userid;
  const user = req.body;

  // Check if userid and user details are provided
  if (!userid || !user) {
    res.status(400).json({
      status: false,
      message: "Please provide a userid and user details."
    });
    return;
  }

  userModel.updateUser(user, userid, (result) => {
    if (result.status) {
      res.status(200).json({
        status: true,
        data: result.data,
        message: "User details updated successfully."
      });
    } else {
      res.status(500).json({
        status: false,
        message: result.msg
      });
    }
  });
});



router.put('/users/block/:userid', (req, res) => {
  const userid = req.params.userid;
  const role = req.body.role;

  // Check if userid and user details are provided
  if (!userid || !role) {
    res.status(400).json({
      status: false,
      message: "Please provide a userid and user details."
    });
    return;
  }

  userModel.updateUserRole(role, userid, (result) => {
    if (result.status) {
      res.status(200).json({
        status: true,
        data: result.data,
        message: "User role updated successfully."
      });
    } else {
      res.status(500).json({
        status: false,
        message: result.msg
      });
    }
  });
});


router.post('/verifyEmail/:userId', (request, response) => {
  const { vcode } = request.body;
  const userId = request.params.userId;

  userModel.verifyEmail(userId, vcode, (result) => {
    if (result.status) {
      response.status(200).json({
        message: 'Email verification successful',
      });
    } else {
      response.status(400).json({
        message: 'Invalid verification code',
      });
    }
  });
});


router.get('/search', (req, res) => {
  const query = req.query.q;

  if (!query) {
    return res.status(400).json({
      status: false,
      message: 'Please provide a search query.'
    });
  }

  userModel.searchUsers(query, (result) => {
    if (result.status) {
      res.status(200).json({
        message: "User's List",
        user: {
          status: true,
          user: result.data
        }
      });
    } else {
      res.status(500).json({
        status: false,
        message: result.msg
      });
    }
  });
});


router.put('/changePassword/:userid', (req, res) => {
  const userid = req.params.userid;
  const { oldPassword, newPassword } = req.body;

  if (!oldPassword || !newPassword) {
    return res.status(400).json({
      status: false,
      message: "Please provide old password and new password."
    });
  }

  userModel.changeUserPass(userid, oldPassword, newPassword, (result) => {
    if (result.status) {
      res.status(200).json({
        status: true,
        message: result.message
      });
    } else {
      res.status(500).json({
        status: false,
        message: result.msg
      });
    }
  });
});


router.post('/forgotPassword', (request, response) => {
  const { email } = request.body;

  if (!email) {
    return response.status(400).json({
      status: false,
      message: 'Please provide an email address.',
    });
  }

  userModel.findUserByEmailForgot(email, (result) => {
    if (result.status) {
      if (result.data.length === 0) {
        response.status(404).json({
          status: false,
          message: 'User not found with the provided email.',
        });
      } else {
        const user = result.data[0];

        console.log("user", user)
        const transporter = nodemailer.createTransport({
          host: 'smtp.hostinger.com',
          port: 587,
          secure: false,
          auth: {
            user: 'contact@skilledfresher.in',
            pass: 'contact@SF2024',
          },
        });

        const mailOptions = {
          from: 'contact@skilledfresher.in',
          to: user.email,
          subject: 'Your Password for Your Account',
          text: `Dear ${user.name},\nYour password is: ${user.password}\nBest regards,\nSkilledFresher.in \nClick here to Login : https://app.skilledfresher.in/login`,

        };

        console.log("mailOptions", mailOptions)
        transporter.sendMail(mailOptions, (error, info) => {
          if (error) {
            console.log(error)
            return response.status(500).json({
              status: false,
              message: 'Failed to send email.',
              error: error.message,

            });

          } else {
            response.status(200).json({
              status: true,
              message: 'Password has been sent to your email address.',
            });
          }
        });
      }
    } else {
      response.status(500).json({
        status: false,
        message: result.msg,
      });
    }
  });
});


router.get("/profile/:userid", async (req, res) => {
  const userid = req.params.userid;

  try {
    userModel.findUserById(userid, (result) => {
      if (result.status) {
        if (result.data.length === 0) {
          res.status(404).json({
            status: false,
            message: 'User not found with the provided user ID.',
          });
        } else {
          const user = result.data[0];
          delete user.password;
          delete user.vcode;

          res.status(200).json({
            status: true,
            message: 'User found.',
            user
          });
        }
      } else {
        res.status(500).json({
          status: false,
          message: result.msg
        });
      }
    });
  } catch (error) {
    res.status(500).json({
      status: false,
      message: error.message || 'An error occurred while retrieving user details.',
    });
  }
});


module.exports = router;
