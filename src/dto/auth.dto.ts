import Joi from 'joi';

export const registerSchema = Joi.object({
  name: Joi.string().trim().min(2).max(120).required(),
  email: Joi.string().trim().email().required(),
  password: Joi.string().min(6).max(128).required(),
});

export const loginSchema = Joi.object({
  email: Joi.string().trim().email().required(),
  password: Joi.string().required(),
});

export const updateUserSchema = Joi.object({
  name: Joi.string().trim().min(1).max(120).optional(),
  email: Joi.string().trim().email().optional(),
  role: Joi.string().valid('USER', 'ADMIN', 'user', 'admin', 'User', 'Admin').optional(),
  status: Joi.string().valid('ACTIVE', 'DISABLED', 'active', 'disabled', 'Active', 'Disabled').optional(),
  isActive: Joi.boolean().optional(),
  active: Joi.boolean().optional(),
}).min(1);