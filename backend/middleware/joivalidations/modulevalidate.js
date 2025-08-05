const Joi = require("@hapi/joi");
const moduleSchema = Joi.object({
  module_title: Joi.string().required(),
  description: Joi.string(),
  active_status: Joi.boolean().default(true),
});
async function validateModule(object) {
  try {
    const value = await moduleSchema.validateAsync(object);
  } catch (error) {
    throw new Error(error);
  }
}
module.exports = { validateModule };
