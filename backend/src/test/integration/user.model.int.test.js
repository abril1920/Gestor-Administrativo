   
const UserModel = require("../../models/user.model");

describe("Pruebas de integración para UserModel", () =>{

    test('Getall: devuelve todos los reg de users table: ', async ()=>{
        const users = await UserModel.getAll();
        expect(users.length).toBeGreaterThanOrEqual(0);
        console.log("Users fetched from DB:", users);
    });

    test('Create: crea un registro nuevo en users table: ', async () =>{
        const newUserData = {
            name: 'TEST_USER',
            mail: 'test_user@example.com'
        }
        const newUser = await UserModel.create(newUserData);
        const [rows]  = await db.query('SELECT * FROM users');

        console.log("New user created:", newUser);
        // console.log("All users in DB after creation:", rows);
    });

    afterAll(async () =>{
        await db.end(); // Cierra la conexión al pool después de todas las pruebas
    });
});