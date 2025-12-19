import { CreateUserDTO } from '../dtos/user.dto';
import {User} from '../models/user.model';
import bcrypt from 'bcrypt';

// Servicio que crea un usuario en la base de datos
export const createUser = async (data: CreateUserDTO): Promise<User> => {
  // Se hashea la contraseña
  const hashedPassword = await bcrypt.hash(data.password, 10);
  const user = await User.create({
    ...data,
    password: hashedPassword,
  });
  return user;
};

export const verifyIfUserExists = async (data: CreateUserDTO) => {
  const validations  = {
    foundByUsername: false,
    foundByEmail: false,
    foundByIdNumber: false
  }
  
  // Verificar username
  const userFoundByUsername = await User.findOne({
    where: {
      username: data.username
    }
  })
  if (userFoundByUsername) validations.foundByUsername = true;

  // Verificar email
  const userFoundByEmail = await User.findOne({
    where: {
      email: data.email
    }
  })
  if (userFoundByEmail) validations.foundByEmail = true;

  // Verificar idnumber
  const userFoundByIdNumber = await User.findOne({
    where: {
      idNumber: data.idNumber
    }
  })
  if (userFoundByIdNumber) validations.foundByIdNumber = true;

  return validations
}