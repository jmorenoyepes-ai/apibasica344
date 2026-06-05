const mongoose = require("mongoose");
var conexion = "";
try {
  // const URI = process.env.MONGOURI;
	const URI = 'mongodb+srv://morenojuanalejandro:Mq1N8dObTeNEiOZd@cluster0.nroh5ic.mongodb.net/prueba433'


  conexion = mongoose.connect(URI);
  console.log("Conectado a la base de datos")
} catch (err) {
  console.log(err);
}

module.exports = conexion;