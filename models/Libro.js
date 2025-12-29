import { v4 as uuidv4} from "uuid";

class Libro {
    libros = []

    traerTodosLosLibros = async () =>{
        return this.libros
    }

    traerLibroPorId = async (id) => {
        return this.libros.find((libro) => libro.id === id)
    }

    agregarLibro = async (params) => {
        const data = {
            id:uuidv4(),
            titulo:params.titulo,
            autor:params.autor,
            editorial:params.editorial,
            fechaPublicacion:params.fechaPublicacion,
            imagen:params.imagen // ruta relativa = string
        }
        this.libros.push(data)
        return data
    }
    editarLibro = async (params) => {
        const identificador = params.id
        const libroEncontrado = this.libros.find((libro) => libro.id === identificador)
        let cambio = false

        if(libroEncontrado){
            if(libroEncontrado.titulo !== params.titulo ||libroEncontrado.titulo !== "" ){
                libroEncontrado.titulo = params.titulo
                cambio = true
            }

            if(libroEncontrado.autor !== params.autor ||libroEncontrado.autor !== "" ){
                libroEncontrado.autor = params.autor
                cambio = true

            }

            if(libroEncontrado.editorial !== params.editorial ||libroEncontrado.editorial !== "" ){
                libroEncontrado.editorial = params.editorial
                cambio = true

            }
            if(libroEncontrado.fechaPublicacion !== params.fechaPublicacion || libroEncontrado.fechaPublicacion !== "" ){
                libroEncontrado.fechaPublicacion = params.fechaPublicacion
                cambio = true

            }

            if(libroEncontrado.imagen !== params.imagen || libroEncontrado.imagen !== "" ){
                libroEncontrado.imagen = params.imagen
                cambio = true

            }
        }

        return cambio
    }

    borrarLibro = async (idLibro) => {
        const libroEncontrado = this.libros.find(libro => libro.id === idLibro)
        
        if(!libroEncontrado){
            return libroEncontrado
        }

        if(libroEncontrado){
            this.libros = this.libros.filter(libro => idLibro !== libro.id)
        }


        return libroEncontrado

    }

}

export default Libro