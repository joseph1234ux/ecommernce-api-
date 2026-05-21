const prisma = require("../config/db")
const { hashPassword, comparePassword } = require("../utils/hash")
const { generateAccessToken } = require("../utils/jwt")
const { registerSchema, loginSchema } = require("../validations/auth.validation")
const { sendEmail } = require("../utils/email")

const registerUser = async (req, res) => {
    try {
        const data = registerSchema.parse(req.body)

        const existingUser = await prisma.user.findUnique({
            where: { email: data.email }
        })

        if (existingUser) {
            return res.status(400).json({ message: "Email already exists" })
        }

        const hashedPassword = await hashPassword(data.password)

        const user = await prisma.user.create({
        data: {
            name: data.name,
            email: data.email,
            password: hashedPassword
        }
    })

    // Send welcome email
    try {
      await sendEmail({
        to: user.email,
        subject: 'Welcome to Ecommerce API!',
        text: `Hello ${user.name},\\n\\nThank you for registering! Your account has been created successfully.\\n\\nBest regards,\\nEcommerce Team`
      });
      console.log('Welcome email sent to', user.email);
    } catch (emailError) {
      console.error('Failed to send welcome email:', emailError.message);
      // Don't fail registration on email error
    }

    res.status(201).json({
        message: "User created",
        user: { id: user.id, email: user.email }
    })

    } catch (error) {
        res.status(400).json({ error: error.message })
    }
}

const loginUser = async (req, res) => {
    try {
        const data = loginSchema.parse(req.body)

        const user = await prisma.user.findUnique({
            where: { email: data.email }
        })

        if (!user) {
            return res.status(400).json({ message: "Invalid credentials" })
        }

        const isMatch = await comparePassword(data.password, user.password)

        if (!isMatch) {
            return res.status(400).json({ message: "Invalid credentials" })
        }

        const token = generateAccessToken({
            userId: user.id,
            role: user.role
        })

        res.json({
            message: "Login successful",
            token
        })

    } catch (error) {
        res.status(400).json({ error: error.message })
    }
}

module.exports = { registerUser, loginUser }