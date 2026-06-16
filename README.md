# Mi Primera API con Express.js

## Descripción

Esta aplicación corresponde a una API RESTful desarrollada con Node.js y Express.js que permite gestionar tareas mediante operaciones CRUD (Crear, Leer, Actualizar y Eliminar).

Los datos se almacenan en un archivo externo llamado data.js utilizando un arreglo de objetos, sin necesidad de utilizar una base de datos.

## Tecnologías utilizadas

- Node.js
- Express.js
- JavaScript
- Postman

## Instalación

1. Clonar o descargar el proyecto.
2. Abrir una terminal en la carpeta del proyecto.
3. Instalar las dependencias:

```bash
npm install
```

4. Ejecutar el servidor:

```bash
node index.js
```

5. Abrir el navegador o Postman y utilizar la siguiente URL:

```text
http://localhost:3000/tareas
```

## Estructura del proyecto

- index.js → Servidor principal
- routes.js → Definición de rutas y operaciones CRUD
- data.js → Almacenamiento de datos
- README.md → Documentación del proyecto

## Endpoint GET

Obtiene todas las tareas registradas.

![GET](capturas/GET-JC.PNG)

## Endpoint POST

Permite crear una nueva tarea.

![POST](capturas/POST-JC.PNG)

## Endpoint PUT

Permite actualizar una tarea existente.

![PUT](capturas/PUT-JC.PNG)

## Endpoint DELETE

Permite eliminar una tarea existente.

![DELETE](capturas/DELETE-JC.PNG)

## Autor

José Coraspe

Evaluación Programación Back End – Instituto Profesional IPG