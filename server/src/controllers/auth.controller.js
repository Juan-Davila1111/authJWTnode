// src/controllers/auth.controller.js
import User from "../models/user.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

// ===================== REGISTER =====================
export const register = async (req, res) => {
    try {
        const { user, password } = req.body;

        // Verificar email duplicado
        const userExists = await User.findOne({ user });
        if (userExists) return res.status(400).json({ error: "El email ya está registrado" });

        // Hashear contraseña
        const hashedPassword = await bcrypt.hash(password, 10);

        // Crear usuario
        const newUser = await User.create({
            user,
            password: hashedPassword,
        });

        res.status(201).json({
            message: "Usuario registrado",
            user: {
                id: newUser._id,
                name: newUser.name,
                email: newUser.email
            }
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// ===================== LOGIN =====================
export const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Verificar si existe el usuario
        const user = await User.findOne({ email });
        if (!user) return res.status(400).json({ error: "Credenciales incorrectas" });

        // Comparar contraseñas
        const validPassword = await bcrypt.compare(password, user.password);
        if (!validPassword) return res.status(400).json({ error: "Credenciales incorrectas" });

        // Crear token
        const token = jwt.sign(
            { id: user._id, email: user.email },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        res.json({
            message: "Login exitoso",
            token,
            user: {
                id: user._id,
                email: user.email,
                name: user.name
            }
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
