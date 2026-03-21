/**
 * Se coloca el controlador como un objeto y luego se exporta como
 * se requiere primero el modelo producto
 */

 const Producto = require('../models/producto');
 const productoCtrl = {};
 
 /**
  * DEFINO LOS MÉTODOS  */
 
 //Obtener todos los productos
 productoCtrl.getProductos = async (req, res) => {
     const productos = await Producto.find();
     res.json(productos);   
}                    
 
 // Crear productos
 
 productoCtrl.createProductos = async (req, res) => { 
    const producto = new Producto(req.body);
    await producto.save();    
    res.json({
        'status': 'Producto guardado'
    });
 }

 //Conseguir un único producto 
 productoCtrl.getUnicoProducto = async (req, res) => {     
     const productoUnico = await Producto.findById(req.params.id); 
     res.json(productoUnico);
 }
 
 //Actualizar producto
 productoCtrl.editarProducto = async (req, res) =>  {
     const { id } = req.params; 
     const productoEdit = {  
         name: req.body.name,
         description: req.body.description,
         price: req.body.price,
         type: req.body.type,
         available: req.body.available,
         creationDate: req.body.creationDate
     };
     await Producto.findByIdAndUpdate(id, {$set: productoEdit}, {new:  true}); 
     res.json({status: 'Producto Actualizado'});
 }

 // Eliminar producto 
 productoCtrl.eliminarProducto = async (req, res) => {
     await Producto.findByIdAndDelete(req.params.id);
     res.json({status: 'Producto Eliminado'});}

//exporto el módulo

module.exports = productoCtrl;




