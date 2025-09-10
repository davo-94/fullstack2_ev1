// Mi primer servidor con Express
const express = require('express'); 
//const path = require('path'); 
const app = express(); 
const PORT = 3000; 

// Servir la carpeta html como estáticos
//app.use(express.static(path.join(__dirname, '..', 'html')));

// Ruta principal 
app.get('/', (req, res) => {
    res.send(`
        <h1>Mi servidor node.js funciona!</h1>
        <p>Hola desde tu servidor virtual</p>
        <p>Puerto: ${PORT}</p>
    `); 
}); 

// Ruta de prueba 
app.get('/api/saludo', (req, res) => {
    res.json({
        mensaje: 'Hola desde tu API!', 
        fecha: new Date(), 
        servidor: 'Node.js + Express'
    });
});

// Iniciar servidor 
app.listen(PORT, () => {
    console.log(`=== SERVIDOR INICIADO ===`);
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
    console.log(`Presiona CTRL+C para detener`);
    console.log(`========================`);
});
