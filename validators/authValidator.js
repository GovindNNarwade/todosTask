const { body } = require('express-validator');


const registerValidation = [
body('name').isLength({ min: 2 }).withMessage('Name must be at least 2 chars'),
body('email').isEmail().withMessage('Valid email required'),
body('password').isLength({ min: 6 }).withMessage('Password min 6 chars'),
];


const loginValidation = [
body('email').isEmail().withMessage('Valid email required'),
body('password').exists().withMessage('Password is required'),
];


module.exports = { registerValidation, loginValidation };