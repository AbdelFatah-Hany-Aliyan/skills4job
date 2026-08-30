import { prisma } from "../config/prisma.js"
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'

const signUpUser =  (async (req,res)=>{

    try {

        const data = req.body

        if(!data.userName || !data.email || !data.phone || !data.password){
            return(res.json({success: false, message: 'Missing Data'}))
        }

        const existUser = await prisma.user.findFirst({
            where:{
                email: data.email
            }
        })

        if(existUser){
            return(res.json({success: false, message:'You alerady have account'}))
        }

        const hashedPassword = await bcrypt.hash(data.password,10)

        const user = await prisma.user.create({
            userName:data.userName,
            email:data.email,
            phone:data.phone,
            password:hashedPassword,
            access: "",
            verified: false
        })

        res.json({success:true,message:"Account Created Successfully!!",user})


    } catch (error) {
        res.status(500).json({success:false,message:'Internal Server Error'})
    }
})

const lognin = async (req,res)=>{
    try {


        const data = req.body

        if(!data.userName || !data.email || !data.phone || !data.password){
            return(res.json({success: false, message: 'Missing Data'}))
        }

        const existUser = await prisma.user.findFirst({
            where:{
                email: data.email
            }
        })

        if(existUser){
            return(res.json({success: false, message:'wrong email or password!'}))
        }

        const hashedPassword = await bcrypt.compare(data.password,existUser.password)

        if(!hashedPassword){
            return(res.json({success: false, message:'wrong email or password!'}))
        }

        const token = jwt.sign(
            {id:userExist.id},
            process.env.JWT_SECRET,
            {expiresIn: '1d'}
        )

        res.status(200).json({success:true,token:{token},user:{userExist}})

    } catch (error) {
        res.status(500).json({success:false,message:'Internal Server Error'})
    }
}

const updateUserAvailabilty = async (req,res)=>{
    try {

        const {userId} = req.body

        const user = await prisma.user.findFirst({
            where:{
                userId: userId
            }
        })

        await prisma.user.update({
            where:{
                userId: userId
            },
            data:{
                active: !user.active
            }
        })

        res.status(200).json({success: true, message: 'User availabilty has been changed'})


    } catch (error) {
        res.status(500).json({success:false,message:'Internal Server Error'})
    }
}

const updateProfile = async (req,res)=>{
    try {

        const data = req.body
        const {userId} = req.userId

        if(!data){
            res.status(500).json({success:false,message:'Missing data'})
        }

        await prisma.user.update({
            where:{
                userId:userId
            },
            data:{
                userName: data.userName,
                password: data.password,
            }
        })

        res.status(200).json({success:true,message:'Username and Password Updated Successfully!'})


    } catch (error) {
        res.status(500).json({success:false,message:'Internal Server Error'})
    }
}

export {signUpUser,lognin, updateUserAvailabilty}