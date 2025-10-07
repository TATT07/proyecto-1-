# ✅ Proyecto 1 — Todo App (Minimal)

**Autor:** tatt07  
**Repositorio GitHub:** https://github.com/TATT07/proyecto-1-  
**Imagen DockerHub:** `tatt07/project1-minimal:latest`  
https://hub.docker.com/r/tatt07/project1-minimal

---

## 📝 Descripción

Aplicación web mínima tipo **To-Do List** desarrollada con **HTML, CSS y JavaScript (vanilla)**.  
Consume la API pública:  
`https://todoapitest.juansegaliz.com/todos`

Permite:
- Listar tareas
- Crear nuevas
- Ver detalles
- Editar
- Eliminar

La app corre en un contenedor con **nginx**, empaquetado en Docker e incluido en DockerHub.

---

## 📂 Estructura del proyecto

proyecto-1-/
├─ public/
│ ├─ index.html
│ ├─ css/
│ │ └─ styles.css
│ └─ js/
│ └─ app.js
├─ Dockerfile
├─ docker-compose.build.yml
├─ docker-compose.run.yml
└─ README.md

yaml
Copiar código

---

## 🌐 API usada

Formato general de respuesta:

```json
{
  "code": 200,
  "data": [... o {}],
  "messages": []
}
Endpoints utilizados:

GET /todos

GET /todos/{id}

POST /todos

PUT /todos/{id}

DELETE /todos/{id}

Ejemplo POST:

json
Copiar código
{
  "title": "Mi tarea",
  "description": "Detalle",
  "isCompleted": false
}
▶️ Ejecución sin Docker (modo rápido)
Desde la carpeta public/:

bash
Copiar código
cd public
python -m http.server 8090
Abrir en el navegador:
http://localhost:8090

🐳 Ejecución con Docker (local build)
Usando docker-compose.build.yml:

bash
Copiar código
docker compose -f docker-compose.build.yml up --build
O en segundo plano:

bash
Copiar código
docker compose -f docker-compose.build.yml up -d --build
Abrir en:
http://localhost:8090

Para detener:

bash
Copiar código
docker compose -f docker-compose.build.yml down
▶️ Ejecutar imagen desde DockerHub (run only)
Archivo docker-compose.run.yml:

yaml
Copiar código
services:
  app:
    image: tatt07/project1-minimal:latest
    ports:
      - "8090:80"
Comandos:

bash
Copiar código
docker compose -f docker-compose.run.yml pull
docker compose -f docker-compose.run.yml up
# o en background
docker compose -f docker-compose.run.yml up -d
Detener:

bash
Copiar código
docker compose -f docker-compose.run.yml down
🔧 Comandos útiles Docker
Ver contenedores:

bash
Copiar código
docker ps --format "table {{.Names}}\t{{.Image}}\t{{.Status}}\t{{.Ports}}"
Logs:

bash
Copiar código
docker logs --tail 200 NOMBRE_CONTENEDOR
Eliminar imagen local:

bash
Copiar código
docker rmi tatt07/project1-minimal:latest
Push (ya realizado):

bash
Copiar código
docker login
docker push tatt07/project1-minimal:latest
✅ Validaciones / comportamiento
Título obligatorio al crear tarea (validación en frontend)

Uso de fetch y async/await

Conversión completed (frontend) ↔ isCompleted (API)

Mensajes simples de error/éxito

Código limpio y minimalista

📸 Pantallazos que se deben incluir en el reporte
GET /todos en Network (response)

POST /todos request + response

PUT /todos/{id} request + response

DELETE /todos/{id} request + response

Consola mostrando console.log(...) de fetch

docker images o build en consola

Imagen en DockerHub (tatt07/project1-minimal)

Repo GitHub mostrando estructura

Vista responsive (mobile + desktop)