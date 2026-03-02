const mongoose = require('mongoose');
require('dotenv').config();

const connection = mongoose.connect(process.env.MONGODB_URI);

connection.then(() => {
  console.log('Conexión exitosa a la base de datos');
}).catch((error) => {
  console.error('Error al conectar a la base de datos', error);
});

module.exports = connection;
