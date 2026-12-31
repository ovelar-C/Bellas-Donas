import jwt from 'jsonwebtoken';
import 'dotenv/config'
export const generarToken = (data) => {
   const payload = {
      sub: data.id,
      email: data.email,
      nombre: data.nombre
   }
   const token = jwt.sign(
      payload,
      process.env.JWT_SECRET,
      { expiresIn: '2h' }
   );
   return token;
}
