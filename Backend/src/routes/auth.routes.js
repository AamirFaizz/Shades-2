
import { Router } from "express";

import AuthController from '../controllers/auth.controller.js'
import IdentifyUser from '../middlewares/user.middleware.js'
import { validateRegister, validateLogin } from '../validator/auth.validation.js'

const AuthRouter = Router()

AuthRouter.post('/register', validateRegister, AuthController.RegisterUser)
AuthRouter.post('/login', validateLogin, AuthController.LoginUser)
AuthRouter.get('/getMe', IdentifyUser, AuthController.getMeUser)
AuthRouter.get('/logout', AuthController.LogoutUser)

export default AuthRouter