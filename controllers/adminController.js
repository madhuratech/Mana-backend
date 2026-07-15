import jwt from "jsonwebtoken";

export const login = (req, res) => {
    const { username, password } = req.body;

    const ADMIN_USERNAME = "ManaClothing";
    const ADMIN_PASSWORD = "manaclothing2026";

    if (
        username !== ADMIN_USERNAME ||
        password !== ADMIN_PASSWORD
    ) {
        return res.status(401).json({
            success: false,
            message: "Invalid username or password",
        });
    }

    const token = jwt.sign(
        { username: ADMIN_USERNAME },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
    );

    res.json({
        success: true,
        token,
    });
};