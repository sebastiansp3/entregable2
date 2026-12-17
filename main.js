const inventarioLibros = [
    {
        titulo: "El Quijote",
        autor: "Miguel de Cervantes",
        disponibilidad: true,
        
    },
    {
        titulo: "Cien años de soledad",
        autor: "Gabriel García Márquez",
        disponibilidad: false,
    },
    {
        titulo: "el Principito",
        autor: "Antoine de Saint-Exupéry",
        disponibilidad: true,
    },
];
inventarioLibros.push({
    titulo: "el hombre mas rico de Babilonia",
    autor: "george S. Clason",
    disponibilidad: true,
});
const librosDisponibles = inventarioLibros.filter(libro => libro.disponibilidad === true);
const [primerLibro] = librosDisponibles;
const { titulo, autor } = primerLibro;
console.log(`recomendacion del dia: "${titulo}" de ${autor}.`);
