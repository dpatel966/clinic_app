const Joi = require("@hapi/joi");
const course = Joi.object({
  course_title: Joi.string().required(),
  description: Joi.string(),
  active_status: Joi.boolean().default(true),
});
async function validateCourse(object) {
  try {
    const value = await course.validateAsync(object);
  } catch (error) {
    throw new Error(error);
  }
}
module.exports = { validateCourse };
