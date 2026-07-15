const joi = require("joi");

const userSchema = joi.object({
  name: joi.string().min(3).required(),
  phone: joi
    .string()
    .pattern(/^\d{10}$/)
    .required(),
  email: joi.string().email().required(),
});

module.exports = userSchema;
