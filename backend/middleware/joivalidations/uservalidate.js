const Joi = require ('@hapi/joi');
const userRegister = Joi.object ({
  name: Joi.string ().required (),
  education: Joi.string ().required (),
  contact: Joi.string ().length (10).required (),
  email: Joi.string ().email ().trim (true).required (),
  password: Joi.string ().min (8).trim (true).required (),
});
async function validateUserDetails (object) {
  try {
    const value = await userRegister.validateAsync (object);
  } catch (error) {
    throw new Error (error);
  }
}

const userLogin = Joi.object ({
  email: Joi.string ().email ().trim (true).required (),
  password: Joi.string ().min (6).trim (true).required (),
});
async function validateUserLogin (object) {
  try {
    const value = await userLogin.validateAsync (object);
  } catch (error) {
    throw new Error (error);
  }
}

module.exports = {validateUserDetails, validateUserLogin};
