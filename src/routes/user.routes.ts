import { Router } from 'express';
import { registerUser } from '../controllers/user.controller';
import { createUserSchema } from '../dtos/user.dto';
import { validateDTO } from '../middlewares/validate-dto.middleware';

const router = Router();

router.post('/', validateDTO(createUserSchema) ,  registerUser);

export default router;
