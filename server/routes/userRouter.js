import express from 'express'
import { lognin, signUpUser,updateUserAvailabilty } from '../controllers/userController.js'
import { userAuth } from '../middleware/authUser.js'
const userRouter = express.Router()

userRouter.post('/signUp',signUpUser)

userRouter.post('/login',lognin)

userRouter.post('/user-update', updateUserAvailabilty)

export default userRouter