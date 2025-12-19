import { Request, Response } from 'express';
import * as userService from '../services/user.service'; // importar todo como userService
import { User } from '../models/user.model';

export const registerUser = async (req: Request, res: Response):Promise<void> => {
  try {
    // Verificar que el usuario no exista ya
    const userConflicts = await userService.verifyIfUserExists(req.body);
    if (userConflicts.foundByEmail || userConflicts.foundByIdNumber || userConflicts.foundByUsername) {
      res.status(409).json({
        message: 'El usuario ya existe en la base de datos',
        details: userConflicts
      });
      return
    };

    const user: User = await userService.createUser(req.body);
    const userData = user.toJSON();
    res.status(201).json({ // 201 --> código de recurso creado
      message: 'Usuario creado con éxito',
      user: { // el usuario creado en la base de datos
        id: userData.id,
        username: userData.username,
        email: userData.email,
      },
    });
    return;
  } catch (error) {
    res.status(500).json({ message: 'Hubo un error al crear el usuario', error });
    return;
  }
};
