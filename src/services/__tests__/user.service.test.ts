import { createUser } from '../user.service';
import { User } from '../../models/user.model';
import bcrypt from 'bcrypt';

jest.mock('../../models/user.model');
jest.mock('bcrypt');

const user = {
  firstName: 'cosme',
  email: 'cosme@mail.com',
  username: 'cosmitosa',
  password: '12345678',
  lastName: 'fulanito',
  lastName2: '',
  role: 'administrador',
  idNumber: 1118999333
}

describe('createUser() (unitario con mocks)', () => {
  // beforeEach(() => {
  //   jest.clearAllMocks();
  // });

  xit('debe crear un usuario con los datos proporsionados', async () => {
    (User.create as jest.Mock).mockResolvedValue({ id: 1, ...user, password: 'hashedpassword' });
    (bcrypt.hash as jest.Mock).mockResolvedValue('hashedpassword');

    const userCreated = await createUser({ ...user });

    expect(userCreated).toHaveProperty('id');
    expect(userCreated.password).toBe('hashedpassword');
    expect(User.create).toHaveBeenCalledWith({
      firstName: user.firstName,
      email: user.email,
      username: user.username,
      password: 'hashedpassword',
      lastName: user.lastName,
      lastName2: user.lastName2,
      role: user.role,
      idNumber: user.idNumber
    });
    expect(bcrypt.hash).toHaveBeenCalledWith(user.password, 10);
    
  }); beforeEach(() => {
    jest.clearAllMocks();
  }); 

  xit('no crea un usuario si el username, email o idNumber ya está siendo usado', async () => {
    (User.create as jest.Mock).mockRejectedValue(new Error('Validation error: username, email or idNumber already exists'));

    await expect(createUser({ ...user })).rejects.toThrow('Validation error: username, email or idNumber already exists');
    expect(User.create).toHaveBeenCalledWith({
      firstName: user.firstName,
      email: user.email,
      username: user.username,
      password: expect.any(String), // La contraseña será un hash
      lastName: user.lastName,
      lastName2: user.lastName2,
      role: user.role,
      idNumber: user.idNumber
    });


  });

  // Puedes agregar más tests para errores, etc.
});
