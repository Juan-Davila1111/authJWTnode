import bcrypt from "bcryptjs";
import User from "../models/user.model.js";

export const createUser = async (req, res) => {
    try {
        const { password, ...rest } = req.body;

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({
            ...rest,
            password: hashedPassword
        });

        res.status(201).json(user);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};
export const getUsers = async (request, response) => {
    try {
        const users = await User.find()
        response.json(users)
    } catch (error) {
        response.status(500).json({ error: error.message })
    }
}

export const getUserById = async (request, response) => {
    const { id } = request.params
    try {
        const user = await User.findById(id)
        if (!user) return response.status(404).json({ error: "Usuario no encontrado" })
        res.json(user)
    } catch (error) {
        res.status(400).json({ error: error.message })
    }
}

export const updateUser = async (request, response) => {
    const { id } = request.params
    const body = request.body
    try {
        const user = await User.findByIdAndUpdate(
            id,
            body,
            { new: true }
        )
        if (!user) return response.status(404).json({ error: "Usuario no encontrado" })
        response.json(user)
    } catch (error) {
        response.status(400).json({ error: error.message })
    }
}

export const deleteUser = async (request, response) => {
    const { id } = request.params
    try {
        const user = await User.findByIdAndDelete(id)
        if (!user) return response.status(404).json({ error: "Usuario no encontrado" })
        response.json({ message: "Usuario Eliminado" })
    } catch (error) {
        response.status(400).json({ error: error.message })
    }
}