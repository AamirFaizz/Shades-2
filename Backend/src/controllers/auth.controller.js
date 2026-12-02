
import userModel from '../model/user.model.js'
import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs'
import redis from '../config/cache.js'


async function RegisterUser(req, res) {
    const { username, email, password } = req.body

    const isAlready = await userModel.findOne({
        $or: [
            { username },
            { email }
        ]
    })

    if (isAlready) {
        return res.status(409).json({
            message: isAlready.username === username ? 'Username Already Exists' : 'Email Already Exists'
        })
    }

    const hash = await bcrypt.hash(password, 10)

    const user = await userModel.create({
        username, email, password: hash
    })

    const token = jwt.sign({
        id: user._id,
        username: user.username
    },
        process.env.JWT_SECRET,
        { expiresIn: '7d' }
    )

    res.cookie('token', token)

    res.status(201).json({
        message: 'User Registation Successfulyl',
        user: {
            id: user._id,
            username: user.username,
            email: user.email
        }
    })

}


async function LoginUser(req, res) {
    const { username, email, password } = req.body

    const user = await userModel.findOne({
        $or: [
            { username: username },
            { email: email }
        ]
    }).select('+password')

    if (!user) {
        return res.status(401).json({
            message: 'User Invlid'
        })
    }

    const isMatchPassword = await bcrypt.compare(password, user.password)

    if (!isMatchPassword) {
        return res.status(404).json({
            message: 'Password Incorrect'
        })
    }

    const token = jwt.sign({
        id: user._id,
        username: user.username
    }, process.env.JWT_SECRET,
        { expiresIn: '7d' }
    )

    res.cookie('token', token)

    res.status(200).json({
        message: 'User Login Successfully',
        user: {
            id: user._id,
            username: user.username,
            email: user.email
        }
    })
}


async function getMeUser(req, res) {
    const user = await userModel.findById(req.user.id)

    res.status(200).json({
        message: 'User Fetched Successfully',
        user
    })
}


async function LogoutUser(req, res) {
    const token = req.cookies.token
    res.clearCookie('token')

    await redis.set(token, Date.now().toString(), 'EX', 3600)

    res.status(200).json({
        message: 'User Logout Successfully'
    })
}

export default { RegisterUser, LoginUser, getMeUser, LogoutUser } 