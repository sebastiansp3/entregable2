¿Que es manipulacion del DOM?
(Modelo de objetos del documento)es la representación en forma de árbol que el navegador crea a partir del código HTML de una página. 
consiste en usar JavaScript para acceder, modificar, agregar o eliminar elementos, atributos y estilos de ese árbol en tiempo real, permitiendo que la página sea dinámica e interactiva sin necesidad de recargarla.


¿Que metodos se usan para capturar los datos en el DOM?
Para seleccionar etiquetas HTML o leer los valores que escribe el usuario, se utilizan principalmente:

 *document.getElementById("id")*: Selecciona un único elemento que tenga ese id específico.

*document.querySelector(".clase"): Selecciona el **primer* elemento que coincida con un selector CSS (puede ser etiqueta, .clase o #id).

 *document.querySelectorAll(".clase"): Selecciona **todos* los elementos que coincidan con el selector CSS y los devuelve en una lista (NodeList).

 *Propiedad .value*: Se usa sobre elementos de formulario (como <input> o <select>) para capturar el texto o dato ingresado por el usuario.


¿Como insertar los datos con el DOM?

Una vez capturados o procesados los datos en JavaScript, se pueden mostrar en la pantalla usando estas técnicas:

1. *Modificar texto plano (.textContent)*: Inserta texto de forma segura dentro de una etiqueta existente.
   javascript
   const parrafo = document.querySelector("#mensaje");
   parrafo.textContent = "Libro agregado con éxito";
   

2. *Insertar estructura HTML (.innerHTML)*: Permite agregar etiquetas HTML completas junto con variables (ideal para listas o tarjetas).
   javascript
   const contenedor = document.querySelector("#lista-libros");
   contenedor.innerHTML = `<p><strong>${titulo}</strong> - ${autor}</p>`;
   

3. *Crear nodos desde cero (createElement + appendChild)*: Crea una etiqueta nueva en memoria y la añade al final de un contenedor sin borrar lo que ya existía.
   javascript
   const nuevoItem = document.createElement("li");
   nuevoItem.textContent = "El Principito";
   document.querySelector("#lista").appendChild(nuevoItem);
   
