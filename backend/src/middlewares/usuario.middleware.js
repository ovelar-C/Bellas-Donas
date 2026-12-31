import { validarString } from "../validators/validador.middleware.js";

export const validarLogin = (req, res, next) => {
   const { email, password } = req.body;

   if (!email || !password) {
      return res.status(400).json({
         error: 'Email y contraseña son obligatorios'
      });
   }
   if (!validarString(email) || !validarString(password)) {
      return res.status(400).json({
         error: "error en los datos"
      })
   }

   if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({
         error: 'El formato del email es inválido'
      });
   }

   next();
};
