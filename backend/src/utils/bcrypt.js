import bcrypt from 'bcrypt';

export const validar = (password) => {
    const passRegex = /^(?=.*[A-Z])(?=.*\d)[A-Za-z\d]{8,}$/;
    return passRegex.test(password);
}

export const hashear = async (password) => {
   const saltRounds = 10;
   return await bcrypt.hash(password,saltRounds)
}

export const comparar = async (password, passUser) => {
   return await bcrypt.compare(password, passUser);

}
