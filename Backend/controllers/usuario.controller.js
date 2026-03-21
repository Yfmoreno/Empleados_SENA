/**
 * Se coloca el controlador como un objeto y luego se exporta como
 * se requiere primero el modelo usuario
 */

 const Usuario = require('../models/usuario');
 const usuarioCtrl = {};
 
 /**
  * DEFINO LOS MÉTODOS  */
 
 //Obtener todos los usuarios
 usuarioCtrl.getUsuarios = async (req, res) => {
     const usuarios = await Usuario.find();
     res.json(usuarios);   
}                    
 
 // Crear usuarios
 
 usuarioCtrl.createUsuarios = async (req, res) => { 
    const usuario = new Usuario(req.body);
    await usuario.save();    
    res.json({
        'status': 'Usuario guardado'
    });
 }

 //Conseguir un único usuario 
 usuarioCtrl.getUnicoUsuario = async (req, res) => {     
     const usuarioUnico = await Usuario.findById(req.params.id); 
     res.json(usuarioUnico);
 }
 
 //Actualizar usuario
 usuarioCtrl.editarUsuario = async (req, res) =>  {
     const { id } = req.params; 
     const usuarioEdit = {  
         name: req.body.name,
         email: req.body.email,
         password: req.body.password,
         role: req.body.role,
         dateRegister: req.body.dateRegister
     };
     await Usuario.findByIdAndUpdate(id, {$set: usuarioEdit}, {new:  true}); 
     res.json({status: 'Usuario Actualizado'});
 }

 // Eliminar usuario 
 usuarioCtrl.eliminarUsuario = async (req, res) => {
     await Usuario.findByIdAndDelete(req.params.id);
     res.json({status: 'Usuario Eliminado'});}

//exporto el módulo

module.exports = usuarioCtrl;