// Aplicación principal de ejemplo
const express = require('express');
const app = express();

app.get('/', (req, res) => {
    res.send('¡Hola desde Claude Code!');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en puerto ${PORT}`);
});