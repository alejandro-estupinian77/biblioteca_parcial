const express = require('express');
const fs = require('fs');
const path = require('path');
const {v4: uuidv4} = require('uuid');
const { validate: validateUUID } = require('uuid');
const { erroresServidor } = require('./middleware/errors');


const app = express();
const PORT = process.env.PORT || 3000;

//Implementar middleware
app.use(express.json());


//Manejo de datos
const cargarLibros = () =>{
    try{
        const data = fs.readFileSync(path.join(__dirname, 'data', 'libros_biblioteca.json'), 'utf-8');
        return JSON.parse(data);
    }catch(error){
        console.log("Error al cargar los libros:", error);
        return [];
    }
}

//Guardar datos
const guardarLibros = (libros) => {
    try {
        fs.writeFileSync(
            path.join(__dirname, 'data', 'libros_biblioteca.json'),
            JSON.stringify(libros, null, 2)
        );
    } catch (error) {
        console.error("Error guardando libros:", error);
    }
};

let libros = cargarLibros();

//Rutas

//GET: Obtener todos los libros
app.get('/api/libros', erroresServidor, (req, res) =>{
    res.status(200).json({
        success: true,
        data: libros
    });
});

//GET: Obtener libros por id
app.get('/api/libros/:id', erroresServidor, (req, res) =>{

    const {idLibro} = req.params.id;

    if(!validateUUID(idLibro)){
        return res.status(400).json({
            success: false,
            message: 'UUID no válido'
        });
    }
    
    const libroEncontrado = libros.find(l => l.id === idLibro);


    if(!libroEncontrado){
        return res.status(404).json({
            success: false,
            message: 'No se ha encontrado ningún libro con ese id'
        });
    }

    res.status(200).json({
        success: true,
        data: libroEncontrado,
        message: 'El libro ha sido encontrado con éxito'
    });
});

//POST: Crear nuevo libro
app.post('/api/libros', erroresServidor, (req, res)=>{
    const { title, author, year} = req.body;

    if(!title || !author){
        return res.status(400).json({
            success: false,
            message: 'Faltan campos obligatorios'
        });
    }

    const libroNuevo = {
        id: uuidv4(),
        title,
        author,
        year,
        createdAt: new Date().toISOString()
    }

    libros.push(libroNuevo);
    guardarLibros(libros);

    res.status(201).json({
        success: true,
        message: 'El libro ha sido creado con éxito'
    });
});

//DELETE: Eliminar libro por id
app.delete('/api/libros/:id', erroresServidor, (req, res) =>{

    const {idLibro} = req.params.id;

    //Validar si el id es UUID
    if(!validateUUID(idLibro)){
        return res.status(400).json({
            success: false,
            message: 'El id del libro no es válido'
        });
    }

    const libroIndex = peliculas.findIndex(pelicula => pelicula.id === idLibro);

    const libroEliminado = peliculas.splice(libroIndex, 1)[0];
    guardarPeliculas(libroEliminado);

    res.json({
        message: "libro eliminado correctamente",
        data: libroEliminado
    });
});


app.listen(PORT, () => {
  console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});

