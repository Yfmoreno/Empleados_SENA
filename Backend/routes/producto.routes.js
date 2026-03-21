const express = require('express');
const router = express.Router();
const productoCtrl = require('../controllers/producto.controller');
router.get('/', productoCtrl.getProductos); // Rutas más limpias (obtener productos)
router.post('/', productoCtrl.createProductos);//guardar
router.get('/:id', productoCtrl.getUnicoProducto);// obtiene un único producto
router.put('/:id',productoCtrl.editarProducto); //Actualizar datos (uno a la vez)
router.delete('/:id', productoCtrl.eliminarProducto);
module.exports = router;
