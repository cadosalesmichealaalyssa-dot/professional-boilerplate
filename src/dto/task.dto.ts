import Joi from 'joi';

export const createTaskSchema = Joi.object({
  title: Joi.string().trim().min(1).max(150).required(),
  description: Joi.string().trim().max(2000).allow('', null).optional(),
  priority: Joi.string().valid('Low', 'Medium', 'High').default('Medium'),
  dueDate: Joi.string().allow('', null).optional(),
  status: Joi.string().valid('Pending', 'Done', 'Disabled').default('Pending'),
  assignee: Joi.string().trim().max(100).allow('', null).optional(),
});

export const updateTaskSchema = Joi.object({
  title: Joi.string().trim().min(1).max(150).optional(),
  description: Joi.string().trim().max(2000).allow('', null).optional(),
  priority: Joi.string().valid('Low', 'Medium', 'High').optional(),
  dueDate: Joi.string().allow('', null).optional(),
  status: Joi.string().valid('Pending', 'Done', 'Disabled').optional(),
  assignee: Joi.string().trim().max(100).allow('', null).optional(),
});