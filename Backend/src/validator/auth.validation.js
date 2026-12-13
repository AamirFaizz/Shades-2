
import { body, validationResult } from 'express-validator'

function validate(req, res, next) {
    const error = validationResult(req)
    if (!error.isEmpty()) {
        return res.status(401).json({
            error: error.array()
        })
    }
    next()
}

export const validateRegister = [
    body('username')
        .notEmpty()
        .withMessage('username is required')
        .isLength({ min: 4 })
        .withMessage('username must be at least 4 characters long'),
    body('email')
        .isEmail().withMessage('Invalid email formate'),
    body('password')
        .isLength({ min: 6 })
        .withMessage('Password must be at least 6 characters long'),
    validate
]

export const validateLogin = [
    body('email')
        .isEmail()
        .withMessage("Invalid email format"),
    body('password')
        .isLength({ min: 6 })
        .withMessage("Password is required"),
    validate
]