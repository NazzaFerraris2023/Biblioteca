import Libro from "../models/Libro";

const libros = new Libro()

class LibrosServices{


    getAllLibros = async () => {
        const data = await libros.traerTodosLosLibros()

        if(data.length() === 0){
            return null
        } 

        return data
    }

    getLibroById = async (id) => {
        const libro = await libros.traerLibroPorId(id)
        return libro
    }

    postLibro = async (params) => {
        nuevoLibro = await libros.agregarLibro(params)
        return nuevoLibro
    }



}

// seguir con los controllers
export default LibrosServices