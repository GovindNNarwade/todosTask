const { body } = require('express-validator');


const createTodoValidation = [
body('title').isLength({ min: 1 }).withMessage('Title required'),
body('description').optional().isString(),
];


const updateTodoValidation = [
body('title').optional().isLength({ min: 1 }).withMessage('Title must not be empty'),
body('description').optional().isString(),
body('completed').optional().isBoolean(),
];


module.exports = { createTodoValidation, updateTodoValidation };