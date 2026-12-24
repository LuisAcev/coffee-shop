import jwt from "jsonwebtoken";

// Exige un token válido en la cabecera "Authorization: Bearer <token>"
export const validateJWT = (req, res, next) => {
  const [type, token] = (req.headers.authorization || "").split(" ");

  if (type !== "Bearer" || !token) {
    return res.status(401).json({ message: "Token no enviado" });
  }

  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
  } catch {
    return res.status(401).json({ message: "Token inválido o expirado" });
  }

  next();
};
