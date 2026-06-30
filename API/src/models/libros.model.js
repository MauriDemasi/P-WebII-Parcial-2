import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const Libro = sequelize.define('Libro', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,      // Es la clave primaria.
        autoIncrement: true,   // Se incrementa automáticamente por MySQL.
    },
    titulo: {
        type: DataTypes.STRING(120),
        allowNull: false,      // Campo obligatorio.
    },
    autor: {
        type: DataTypes.STRING(100),
        allowNull: false,
    },
    isbn: {
        type: DataTypes.STRING(50),
        allowNull: false,
    },
    paginas: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
    editorial: {
        type: DataTypes.STRING(100),
        allowNull: true,
    },
    sinopsis: {
        type: DataTypes.TEXT,
        allowNull: true,
    }
}, {
    tableName: 'libros',    // Nombre exacto de la tabla en la base de datos.
    timestamps: false,        // No agregamos columnas createdAt ni updatedAt.
});

export default Libro;