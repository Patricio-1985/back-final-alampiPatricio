#  Pet Adoption API:
REST API para gestión de adopciones de mascotas, construida con Node.js, Express y MongoDB.

## Docker Hub: 
```bash: 
docker pull patriciofac/pet-adoption:latest
```
 **Image link:** https://hub.docker.com/r/patriciofac/pet-adoption

##  Correr con Docker:

### 1. Pull de la imagen:
```bash
docker pull patriciofac/pet-adoption:latest
```
### 2. Correr el contenedor:
```bash
docker run -d \
  -p 8080:8080 \
  -e MONGODB_URI= \
  --name pet-adoption \
  patriciofac/pet-adoption:latest

```
### 3. Acceder a la API:
```
http://localhost:8080/api/users
http://localhost:8080/api/pets
http://localhost:8080/api/adoptions
http://localhost:8080/api-docs   ← Swagger UI
```

##  Buildear la imagen localmente:
```bash
git clone 
cd proyectoFinal-alampiPatricio
docker build -t pet-adoption .
docker run -d -p 8080:8080 -e MONGODB_URI= pet-adoption
```

##  Correr los tests:
```bash
npm install
npm test
```
##  Estructura del proyecto:
```
src/
     config/                    → Conexión DB y configuración Swagger
     controllers/         → Lógica de negocio
     dao/                         → Data Access Objects
     middlewares/    → Manejo de errores
     models/                 → Schemas de Mongoose
     router/                   → Rutas de Express
test/
        adoption.test.js
```
## Tech stack:

- Node.js 20
- Express 5
- MongoDB + Mongoose
- Swagger (swagger-jsdoc + swagger-ui-express)
- Mocha + Chai + Supertest