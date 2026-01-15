const ProductModel = require("../models/product.model");

const ProductController = {
    getall: async(req, res) =>{
        try {
            const products = await ProductModel.getAll();
            res.json(products);
        } catch (err) {
            console.error(err);
            res.status(500).json({ error: 'Error obteniendo productos' });   
        }
    },
    create: async(req, res)=>{
        try {
            const {name, cost, price, unit} = req.body;
            const result = await ProductModel.create({name,cost,price,unit});
            res.status(201).json({message: "Usuario creado"});
        } catch (err) {
            console.error(err);
            res.status(500).json({ error: 'Error creando producto' });
        }
    },
    update: async(req, res)=>{
        const {id} = req.params;
        console.log("id: ",id);
        const {name, cost, price, unit} = req.body;
        console.log(req.body);
        if (!id) {
            return res.status(400).json({ message: "ID requerido" });
        }
        if (!name || cost == null || price == null || unit == null) {
            return res.status(400).json({ message: "Datos incompletos" });
        }
        if (cost < 0 || price < 0 || unit < 0) {
            return res.status(400).json({ message: "Valores inválidos" });
        }
        try {
            const result = await ProductModel.update({id, name, cost, price, unit});
            if (!result) {
                return res.status(404).json({ message: "Producto no encontrado" });
            }
            return res.status(200).json(result);
        } catch (err) {
            console.error(err);
            res.status(500).json({ error: 'Error actualizando producto' });
        }
    },
    remove: async(req, res)=>{
        const {id} = req.params;
        try {
            const del = await ProductModel.delete(id);

            if (!del) {
                return res.status(404).json({ message: "Producto no encontrado" });
            }
            return res.status(200).json({ message: "Producto eliminado correctamente" });
        } catch (err) {
            console.error(err);
            return res.status(500).json({ message: "Error al eliminar producto" });
        }
    }
};

module.exports = ProductController;