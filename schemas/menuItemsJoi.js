const Joi = require("joi");

const menuItemSchema = Joi.object({
  name: Joi.string().min(3).required(),
  price: Joi.number().positive().required(),
  category: Joi.string().min(3).required(),
});

module.exports = menuItemSchema;
