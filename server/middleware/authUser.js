import jwt from 'jsonwebtoken'

const userAuth = async (req,res,next) => {
    try {

        const header = req.headers.authorization

        if(!header || !header.startsWith('Bearer ')){
            return res.status(401).json({success:false, message:'No Authorization, login to be authorized'})
        }

        const token = header.split(' ')[1]

        if(!token || token === 'undefined'){
            return res.status(401).json({success:false,message:'something went wrong'})
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        req.userId = decoded.id

        next()

    } catch (error) {
        return res.json(403).json({success: false, message:'not authorized'})
    }
}

export {userAuth}