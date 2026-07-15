const Joi = require("joi");

const orderSchema = Joi.object({
  customerId: Joi.string().required(),
  itemId: Joi.string().required(),
  quantity: Joi.number().integer().min(1).required(),
  isTakeaway: Joi.boolean().required(),
});

module.exports = orderSchema;
