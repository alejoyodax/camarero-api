import { Request, Response, NextFunction } from 'express';
import { ObjectSchema } from 'joi';

// Función para validar si un DTO es válido
export const validateDTO = (schema: ObjectSchema) => {
  return (req: Request, res: Response, next: NextFunction): any => {
    const { error } = schema.validate(req.body, { abortEarly: false }); // abortEarly --> false (así encuentra todos los errores)
    if (error) {
      return res.status(400).json({
        message: 'Error en validación de datos',
        details: error.details.map(d => d.message),
      });
    }
    next();
  };
};
