// src/validations/product.validation.js
const Joi = require('joi');

const createProductSchema = Joi.object({
  name: Joi.string().min(2).max(150).required(),
  description: Joi.string().min(10).required(),
  price: Joi.number().positive().required(),
  discountPrice: Joi.number().positive().optional(),
  stock: Joi.number().integer().min(0).required(),
  sku: Joi.string().min(2).max(50).required(),
  categoryId: Joi.string().uuid().required(),
  images: Joi.array()
    .items(
      Joi.object({
        url: Joi.string().uri().required(),
      })
    )
    .optional(),
});

const updateProductSchema = Joi.object({
  name: Joi.string().min(2).max(150).optional(),
  description: Joi.string().min(10).optional(),
  price: Joi.number().positive().optional(),
  discountPrice: Joi.number().positive().optional(),
  stock: Joi.number().integer().min(0).optional(),
  sku: Joi.string().min(2).max(50).optional(),
  categoryId: Joi.string().uuid().optional(),
  images: Joi.array()
    .items(
      Joi.object({
        url: Joi.string().uri().required(),
      })
    )
    .optional(),
});

module.exports = {
  createProductSchema,
  updateProductSchema,
}; 