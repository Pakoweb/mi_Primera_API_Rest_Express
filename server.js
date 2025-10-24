// Importar el módulo de Express
import express from "express";

// Crear una instancia de la aplicación Express
const app = express();

// Middleware para poder procesar datos en formato JSON
app.use(express.json());

const clientesRoutes = require("./routes/clientesRoutes");
app.use('/api/clientes', clientesRoutes);

const PORT=3000;
app.listen(PORT, () => {
console.log('Servidor escuchando en http://localhost:3000');
});
// Definir una ruta básica (endpoint) de prueba
/*app.get("/", (req, res) => {
res.send("Hola, soy Paco Garcia ,y esto es un infierno");
});



//http://localhost:3000/clientes?nombre=Paco&apellido=Garcia
app.get("/clientes", (req, res) => {

    const nombre=req.query.nombre;
    const apellido=req.query.apellido;

        if(apellido==null){
            res.send("Listado de clientes"+" "+nombre)
        }else{
            res.send("Listado de clientes"+" "+nombre+" "+apellido)
        }

       res.send("Listado de clientes: " + nombre +" "+ apellido);
});





app.get("/productos", (req, res) => {
res.send("Listado de productos");
});

app.post("/productos", (req, res) => {
    const contenido = req.body;

    /*for (let index = 0; index < array.length; index++) {
        const element = array[index];
        console.log(element);
        
    }*/
    //console.log(contenido);
/*res.send("Listado de productos,Llamada post"+" "+contenido.nombre+" "+contenido.apellido);
});

app.put("/productos", (req, res) => {
res.send("Llamada put");
});


// Definir el puerto donde escuchará el servidor
const PORT = 3000;
// Iniciar el servidor y escuchar peticiones en el puerto definido
app.listen(PORT, () => {
console.log(`✅ Servidor en ejecución: http://localhost:${PORT}`);
});*/
