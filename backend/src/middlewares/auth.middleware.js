import jwt from "jsonwebtoken";
import database from "../config/database.js";

export const verificarAuth = async (req, res, next) => {
   try {
      const authHeader = req.headers.authorization;
      if (!authHeader || !authHeader.startsWith("Bearer ")) {
         return res.status(401).json({
            error: "No autorizado",
         });
      }
      const token = authHeader.split(" ")[1];

      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      const usuario = await database.prisma.usuario.findUnique({
         where: {
            id: decoded.sub,
         },
         select: {
            id: true,
            nombre: true,
            email: true,
         },
      });

      if (!usuario) {
         return res.status(401).json({
            error: "Usuario no autorizado",
         });
      }

      req.usuario = usuario;

      next();
   } catch (error) {
      return res.status(401).json({
         error: "token invalido o expiradp",
      });
   }
};
