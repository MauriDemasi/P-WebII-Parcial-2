import "dotenv/config";
import Libro from "../src/models/libros.model.js";
import Taller from "../src/models/talleres.model.js";
import sequelize from "../src/config/database.js";

const librosSeed = [
  {
    titulo: "Veintemil Leguas de Viaje Submarino",
    autor: "Julio Verne",
    isbn: "L1-00002544-JV",
    paginas: 325,
    editorial: "Pierre-Jules Hetzel",
    sinopsis: "Viaje Submarino",
  },
  {
    titulo: "Cuentos de la Selva",
    autor: "Horacio Quiroga",
    isbn: "L2-00002544-HQ",
    paginas: 360,
    editorial: "Editorial Latina",
    sinopsis: "Cuentos Varios",
  },
  {
    titulo: "Bar del Infierno",
    autor: "Alejandro Dolina",
    isbn: "L3-00002544-AD",
    paginas: 360,
    editorial: "Norma",
    sinopsis: "Bestseller",
  },
];

const talleresSeed = [
  {
    nombre: "Oratoria para Programadores",
    profesor: "Pablo Aronna",
    duracionMeses: 3,
    costo: 30000,
    diaHorario: "Martes y Jueves 19:00 - 21:00",
    requisitos: "Saber Programar",
  },
  {
    nombre: "Literatura para Niños",
    profesor: "Elsa Gines",
    duracionMeses: 4,
    costo: 10000,
    diaHorario: "Lunes y Miércoles 10:00 - 12:00",
    requisitos: "N/A",
  },
];

const runSeed = async () => {
  try {
    await sequelize.authenticate();
    console.log("Conexión a la base de datos establecida.");

    await sequelize.sync({ alter: true });
    console.log("Tablas sincronizadas.");

    for (const item of librosSeed) {
      const [libro, created] = await Libro.findOrCreate({
        where: { isbn: item.isbn },
        defaults: item,
      });
      console.log(
        created
          ? `Libro creado: ${libro.titulo}`
          : `Libro ya existe: ${libro.titulo}`,
      );
    }

    for (const item of talleresSeed) {
      const [taller, created] = await Taller.findOrCreate({
        where: { nombre: item.nombre },
        defaults: item,
      });
      console.log(
        created
          ? `Taller creado: ${taller.nombre}`
          : `Taller ya existe: ${taller.nombre}`,
      );
    }

    console.log("Seed completado correctamente.");
  } catch (error) {
    console.error("Error al ejecutar el seed:", error);
  } finally {
    await sequelize.close();
  }
};

runSeed();
