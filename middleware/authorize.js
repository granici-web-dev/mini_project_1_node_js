import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

function JWTauthorize(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  const token = authHeader.split(" ")[1];
  jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
    if (err) {
      return res.status(400).json({ error: "Invalid token." });
    }
    req.user = decoded;
    next();
  });
}
export default JWTauthorize;
