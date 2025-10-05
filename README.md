# Proyecto 1 - Todo App (HTML + CSS + JS)


## Descripción
Proyecto simple que consume la API pública https://todoapitest.juansegaliz.com/todos


## Estructura
- `public/` - archivos estáticos (index.html, css, js)
- `Dockerfile` - imagen basada en nginx
- `docker-compose.build.yml` - build + run
- `docker-compose.run.yml` - run desde DockerHub (pull)


## Ejecutar local (sin Docker)
Abrir `public/index.html` en el navegador (se recomienda usar un servidor local como Live Server o `python -m http.server`).


## Con Docker (build local)
1. Edita `docker-compose.build.yml` y cambia `YOUR_DOCKERHUB_USERNAME`.
2. `docker-compose -f docker-compose.build.yml up --build`
3. Abrir http://localhost:8081


## Usar imagen desde DockerHub
1. Asegúrate de tener la imagen pública en DockerHub con el nombre `YOUR_DOCKERHUB_USERNAME/project1:latest`.
2. `docker-compose -f docker-compose.run.yml up`


## Notas
- Recomendado capturar pantallazos de la pestaña Network en DevTools cuando consumas la API.