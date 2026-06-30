import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const Taller = sequelize.define('Taller', {
    // Cada propiedad representa una columna de la tabla.
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,      // Es la clave primaria.
        autoIncrement: true,   // Se incrementa automáticamente por MySQL.
    },
    nombre: {
        type: DataTypes.STRING(120),
        allowNull: false,      // Campo obligatorio.
    },
    profesor: {
        type: DataTypes.STRING(100),
        allowNull: false,
    },
    duracionMeses: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
    costo: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
    diaHorario: {
        type: DataTypes.STRING(100),
        allowNull: true,
    },
    requisitos: {
        type: DataTypes.TEXT,
        allowNull: true,
    }
}, {
    tableName: 'talleres',    // Nombre exacto de la tabla en la base de datos.
    timestamps: false,        // No agregamos columnas createdAt ni updatedAt.
});

export default Taller;