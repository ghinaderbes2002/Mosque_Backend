import prisma from "../../prisma/prismaClient.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const UserRegister = async (req, res) => {
    try {
      
        const {name_user,email,password,phone_number} = req.body;

        const existingUser = await prisma.users.findFirst({
            where: { name_user }
        });

        if (existingUser) {
            return res.status(400).json({ state: "false", msg: "User name already exists" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = await prisma.users.create({
            data: {
                name_user,
                password: hashedPassword,
                phone_number,
                email
            }
        });

        res.status(201).json({ state: "success", msg: "Registration successful", user: newUser });
    } catch (error) {
        console.error("Registration error:", error);
        res.status(500).json({ state: "false", error: "Internal server error" });
    }
};



export const UserLogin = async (req, res) => {
    try {
        const { name_user, password } = req.body;

        const user = await prisma.users.findFirst({
            where: { name_user }
        });

        if (!user) {
            return res.status(400).json({ state: "false", msg: "Invalid credentials" });
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);

        if (!isPasswordValid) {
            return res.status(400).json({ state: "false", msg: "Invalid credentials" });
        }

        const token = jwt.sign(
            {
                id:user.user_id,
                name_user: user.name_user
            },
            process.env.JWT_SECRET,  // تأكد أنك ضايف متغير JWT_SECRET في .env
            { expiresIn: "1h" }
        );

        res.status(200).json({
            state: "success",
            msg: "Login successful",
            token: token,
            user: {
                id: user.user_id,
                name_user: user.name_user,
                phone_number: user.phone_number,
                email: user.email
            }
        });
    } catch (error) {
        console.error("Login error:", error);
        res.status(500).json({ state: "false", error: "Internal server error" });
    }
};


export const UserProfile = async (req, res) => {
    const authHeader = req.headers.authorization;
  
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ msg: "No token provided" });
    }
  
    const token = authHeader.split(" ")[1];
  
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
  
      const user = await prisma.users.findUnique({
        where: { user_id: decoded.id },
        select: {
          user_id: true,
          name_user: true,
          email: true,
          phone_number: true
        }
      });
  
      if (!user) {
        return res.status(404).json({ msg: "User not found" });
      }
  
      res.status(200).json({ msg: "Profile retrieved", user });
  
    } catch (error) {
      console.error("Profile error:", error);
      res.status(403).json({ msg: "Invalid or expired token" });
    }
  };