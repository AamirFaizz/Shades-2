
import { Router } from "express";

import AuthController  from '../controllers/auth.controller.js'
import IdentifyUser from '../middlewares/user.middleware.js'

const AuthRouter = Router()

AuthRouter.post('/register', AuthController.RegisterUser)
AuthRouter.post('/login', AuthController.LoginUser)
AuthRouter.get('/getMe',IdentifyUser, AuthController.getMeUser)
AuthRouter.get('/logout', AuthController.LogoutUser)

export default AuthRouter