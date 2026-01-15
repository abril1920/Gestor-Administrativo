const db = require("../config/database");

const ProductModel={
    getAll: async ()=>{
        const [rows] = await db.query('SELECT * FROM products');
    return rows;
    },  
    create: async ({name,cost,price,unit})=>{
        const [result] = await db.query(
            'INSERT INTO products (name, cost, price, unit) VALUES (?,?,?,?);',
            [name,cost,price,unit]);
        return result
    },
    update:async({id, name, cost, price, unit})=>{
        const [result] = await db.query(
            'UPDATE products SET name=?, cost=?, price=?, unit=? WHERE id=?;', 
            [name, cost, price, unit, id]);
        return result;
    },
    delete:async(id)=>{
        const [result]= await db.query(
            'DELETE FROM products WHERE id=?;', 
            [id]);
        return result.affectedRows > 0;
    }
};

module.exports = ProductModel;