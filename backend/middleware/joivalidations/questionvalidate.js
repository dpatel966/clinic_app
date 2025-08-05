const Joi = require("@hapi/joi");
const questions = Joi.object({
  moduleId: Joi.required(),
  quesLevel: Joi.required(),
  question: Joi.string().required(),
  option1: Joi.string(),
  option2: Joi.string(),
  option2: Joi.string(),
  option3: Joi.string(),
  option4: Joi.string(),
  answer: Joi.string(),
  active_status: Joi.boolean().default(true),
});
async function validateQuestions(object) {
  try {
    const value = await questions.validateAsync(object);
  } catch (error) {
    throw new Error(error);
  }
}

module.exports = { validateQuestions };
