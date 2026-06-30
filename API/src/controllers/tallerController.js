import Taller from '../models/talleres.model.js'

const TallerController = {
    obtener: async (req, res) => {
        try {
            const data = await Taller.findAll();
            res.json({
                estado: true,
                data,
            });
        } catch (error) {
            console.error('Error al obtener Tallers:', error);
            res.status(500).json({
                estado: false,
                mensaje: 'Error al obtener Tallers',
                error: error.message,
            });
        }
    },

    obtenerPorId: async (req, res) => {
        try {
            const id = parseInt(req.params.id, 10);

            const data = await Taller.findByPk(id);

            if (!data) {
                // 404 significa "no encontrado".
                return res.status(404).json({
                    estado: false,
                    mensaje: 'Taller no encontrada',
                });
            }

            res.json({
                estado: true,
                data,
            });
        } catch (error) {
            console.error('Error al obtener Taller:', error);
            res.status(500).json({
                estado: false,
                mensaje: 'Error al obtener Taller',
                error: error.message,
            });
        }
    },

};

export default TallerController;
