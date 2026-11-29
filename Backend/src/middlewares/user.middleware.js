
import jwt from 'jsonwebtoken'
import redis from '../config/cache.js'

async function IdentifyUser(req, res, next) {
    const token = req.cookies.token

    if(!token) {
        return res.status(401).json({
            message: 'Unauthorized Access'
        })
    }

    const isTokenBlacklist = await redis.get(token)

    if(isTokenBlacklist) {
        return res.status(401).json({
            message: 'Token Blacklist'
        })
    }

    try {
        const decoded = jwt.verify(token, process.env.JET_SECRET)

        req.user = decoded
        next()

    } catch (error) {
        return res.status(401).json({
            message: 'Invalid Toekn'
        })
    }
}

export default IdentifyUser