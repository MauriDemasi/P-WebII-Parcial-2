import Libro from '../models/libros.model.js'

const LibroController = {
    obtener: async (req, res) => {
        try {
            const data = await Libro.findAll();
            res.json({
                estado: true,
                data,
            });
        } catch (error) {
            console.error('Error al obtener Libros:', error);
            res.status(500).json({
                estado: false,
                mensaje: 'Error al obtener Libros',
                error: error.message,
            });
        }
    },

    obtenerPorId: async (req, res) => {
        try {
            const id = parseInt(req.params.id, 10);

            const data = await Libro.findByPk(id);

            if (!data) {
                // 404 significa "no encontrado".
                return res.status(404).json({
                    estado: false,
                    mensaje: 'Libro no encontrada',
                });
            }

            res.json({
                estado: true,
                data,
            });
        } catch (error) {
            console.error('Error al obtener Libro:', error);
            res.status(500).json({
                estado: false,
                mensaje: 'Error al obtener Libro',
                error: error.message,
            });
        }
    },

};

export default LibroController;
