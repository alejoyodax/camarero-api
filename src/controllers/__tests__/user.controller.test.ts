import app from "../../app";
import request from "supertest";
import { sequelize } from "../../config/database";
import { initUserModel } from "../../models/user.model";

const user = {
  firstName: 'cosme',
  email: 'cosme@mail.com',
  username: 'cosme',
  password: '12345678',
  lastName: 'fulanito',
  lastName2: 'copillas',
  role: 'administrador',
  idNumber: 111333666
}

describe("POST /api/user", () => {
  const USER_ENDPOINT = "/api/user";
  
  beforeEach(async () => {
    initUserModel(sequelize);
    await sequelize.sync({ force: true }); // Limpia la base antes de cada test
  });

  it("debería crear un usuario en la base de datos y responder código de estado 201", async () => {
    const response = await request(app).post(USER_ENDPOINT)
      .send({
        ...user
      })
    
    expect(response.statusCode).toBe(201);
    expect(response.body).toEqual({
        message: "Usuario creado con éxito",
        user: {
          id: 1,
          email: "cosme@mail.com",
          username: "cosme"
        }
    })
  });

  describe("cuando algún dato del usuario no es válido", () => {
    beforeEach(async () => {
      initUserModel(sequelize);
      await sequelize.sync({ force: true }); // Limpia la base antes de cada test
    });

    it("debería retornar 400 si firstName es un número", async () => {
      const response = await request(app).post(USER_ENDPOINT).send({ ...user, firstName: 234 });
      expect(response.statusCode).toBe(400);
    });

    it("debería retornar 400 si email es un número", async () => {
      const response = await request(app).post(USER_ENDPOINT).send({ ...user, email: 234 });
      expect(response.statusCode).toBe(400);
    });

    it("debería retornar 400 si username es un número", async () => {
      const response = await request(app).post(USER_ENDPOINT).send({ ...user, username: 234 });
      expect(response.statusCode).toBe(400);
    });

    it("debería retornar 400 si password es un número", async () => {
      const response = await request(app).post(USER_ENDPOINT).send({ ...user, password: 234 });
      expect(response.statusCode).toBe(400);
    });

    it("debería retornar 400 si lastName es un número", async () => {
      const response = await request(app).post(USER_ENDPOINT).send({ ...user, lastName: 234 });
      expect(response.statusCode).toBe(400);
    });

    it("debería retornar 400 si lastName2 es un número", async () => {
      const response = await request(app).post(USER_ENDPOINT).send({ ...user, lastName2: 2324 });
      expect(response.statusCode).toBe(400);
    });

    it("debería retornar 400 si role es un número", async () => {
      const response = await request(app).post(USER_ENDPOINT).send({ ...user, role: 234 });
      expect(response.statusCode).toBe(400);
    });

    it("debería retornar 400 si idNumber no es un número válido", async () => {
      const response = await request(app).post(USER_ENDPOINT).send({ ...user, idNumber: "123abc456" });
      expect(response.statusCode).toBe(400);
    });
  })

  describe("cuando ya existe un usuario con el mismo dato único", () => {
    // Datos únicos de usuario: username, email y idNumber
    // Crear el usuario antes de cada test
    beforeEach(async () => {
      await request(app).post(USER_ENDPOINT).send({...user})
    })
  
    it("debe retornar código 409 al intentar crear usuario con mismo 'username'", async () => {
      const response = await request(app).post(USER_ENDPOINT).send({ ...user, email: "email@diferente.com", idNumber: 111222333 })
      expect(response.statusCode).toBe(409)
    })

    it("debe retornar código 409 al intentar crear usuario con mismo 'email'", async () => {
      const response = await request(app).post(USER_ENDPOINT).send({ ...user, username: "jhondoe" , idNumber: 111222333 })
      expect(response.statusCode).toBe(409)
    })

    it("debe retornar código 409 al intentar crear usuario con mismo 'idNumber'", async () => {
      const response = await request(app).post(USER_ENDPOINT).send({ ...user, username: "jhondoe",  email: "email@diferente.com", })
      expect(response.statusCode).toBe(409)
    })
  });

  describe("cuando se creen nuevos usuarios", () => {

    it("debería crear un id consecutivo para cada usuario nuevo", async () => {
      const response1 = await request(app).post(USER_ENDPOINT).send({...user, username: "jhondoe" , email: "email@diferente.com", idNumber: 111222333});
      const response2 = await request(app).post(USER_ENDPOINT).send({...user, username: "jhondoe1" , email: "email@diferente2.com", idNumber: 211222333});
      const response3 = await request(app).post(USER_ENDPOINT).send({...user, username: "jhondoe2" , email: "email@diferente3.com", idNumber: 311222333});
      const response4 = await request(app).post(USER_ENDPOINT).send({...user, username: "jhondoe3" , email: "email@diferente4.com", idNumber: 411222333});

      expect(response1.statusCode).toBe(201)
      expect(response2.statusCode).toBe(201)
      expect(response3.statusCode).toBe(201)
      expect(response4.statusCode).toBe(201)

      expect(response1.body.user.id).toEqual(1)
      expect(response2.body.user.id).toEqual(2)
      expect(response3.body.user.id).toEqual(3)
      expect(response4.body.user.id).toEqual(4)
    });

  })

});