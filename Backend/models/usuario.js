const mongoose = require('mongoose');
const {Schema} = mongoose;

const UsuarioSchema = new Schema({
    name: {type:String, require:true},
    email: {type:String, require:true},
    password: {type:String, require:true},
    role: {type:String, default: 'usuario'},
    dateRegister: {type:Date, default: Date.now},
});

module.exports = mongoose.model('Usuario', UsuarioSchema);