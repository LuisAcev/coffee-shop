import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { getPool, sql } from "../DB/connection.js";

// Login: comprueba las credenciales y devuelve un token
export const login = async (req, res) => {
  try {
    const { username, password } = req.body ?? {};

    if (
      typeof username !== "string" ||
      typeof password !== "string" ||
      !username ||
      !password
    ) {
      return res
        .status(400)
        .json({ message: "Usuario y contraseña son obligatorios" });
    }

    const result = await getPool()
      .request()
      .input("username", sql.NVarChar(50), username)
      .query("SELECT Id, Username, PasswordHash FROM Users WHERE Username = @username");
    const user = result.recordset[0];

    // Mismo mensaje en ambos casos, para no revelar qué usuarios existen
    if (!user || !(await bcrypt.compare(password, user.PasswordHash))) {
      return res
        .status(401)
        .json({ message: "Usuario o contraseña incorrectos" });
    }

    const token = jwt.sign(
      { id: user.Id, username: user.Username },
      process.env.JWT_SECRET,
      { expiresIn: "8h" },
    );

    res.status(200).json({ token });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error al iniciar sesión" });
  }
};
