const db = require("../config/database");
const UserModel = require("../models/user.model");

// sirve para mockear el módulo de la base de datos
jest.mock('../config/database', () => ({
  query: jest.fn(),
}));

describe('UserModel', () => {

    // Limpia los mocks después de cada prueba
    afterEach(() => {
        jest.clearAllMocks();
    });

    test('GetAll devuelve lista de usuarios', async () => {
      const fakeRows = [
        { id: 1, name: 'Molly', email: 'molly@example.com' },
        { id: 2, name: 'July', email: 'july@example.com' },
      ];
      db.query.mockResolvedValue([fakeRows]);
      const users = await UserModel.getAll();
      expect(db.query).toHaveBeenCalledWith(
        'SELECT * FROM users'
      );

      // 2. Verificamos que la función devuelve lo que esperamos
      expect(users).toEqual(fakeRows);
      console.log("GetAll returned users:", users); 
    });
})