import Joi from 'joi';

// DTO para creación de usuario (lo que llega en el body de la petición)
export interface CreateUserDTO {
  username: string;
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  lastName2: string;
  idNumber: number;
  role: string; // (administrador, cajero, mesero)
}

// Esquema validador de usuario
export const createUserSchema = Joi.object({
  username: Joi.string().min(3).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
  firstName: Joi.string().min(2).required(),
  lastName: Joi.string().min(2).required(),
  lastName2: Joi.string().min(2),
  idNumber: Joi.number().min(5).required(),
  role: Joi.string().min(2).required(),
});

// Los datos retornados al crear un usuario
export interface CreatedUserDTO {
  id: string
  username: string;
  email: string;
}