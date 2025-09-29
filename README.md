## 📄 `README.md`

````markdown
# 📌 Booking Backend

Backend del sistema **Booking**, desarrollado con **Node.js**, **Express**, **MongoDB** y gestionado con **pnpm**.  
Este proyecto implementa la lógica de negocio y expone una API RESTful para ser consumida por el frontend.

---

## 🚀 Requisitos previos

- [Node.js](https://nodejs.org/) v18 o superior  
- [pnpm](https://pnpm.io/) (gestor de paquetes)  
- [MongoDB](https://www.mongodb.com/) (local o Atlas en la nube)  
- Git

---

## 🔧 Instalación de pnpm

Si no tienes `pnpm` instalado:

```bash
npm install -g pnpm
````

Verifica la instalación:

```bash
pnpm -v
```

---

## 📂 Instalación del proyecto

Clona el repositorio:

```bash
git clone https://github.com/Johan-py/Alquiler_servicios_backend.git
cd booking-backend
```

Instala las dependencias:

```bash
pnpm install
```

---

## ⚙️ Configuración de entorno

Crea un archivo `.env` en la raíz del proyecto con la configuración de MongoDB y el puerto:

```env
PORT=4000
MONGO_URI=mongodb://localhost:27017/bookingdb
```

> ⚠️ Nunca subas este archivo al repositorio. Ya está en `.gitignore`.

---

## ▶️ Scripts disponibles

En `package.json` se definen los siguientes scripts:

* **Iniciar en modo desarrollo (con nodemon):**

  ```bash
  pnpm run dev
  ```

* **Iniciar en modo producción:**

  ```bash
  pnpm start
  ```

* **Linting del código:**

  ```bash
  pnpm run lint
  ```

---

## 📦 Dependencias principales

* **express** → Framework backend
* **mongoose** → ODM para MongoDB
* **dotenv** → Manejo de variables de entorno

### Dependencias de desarrollo

* **nodemon** → Reinicio automático en desarrollo
* **eslint** → Estilo y buenas prácticas

---

## 🛠️ Estructura del proyecto

```
booking-backend/
│── .gitignore
│── README.md
│── package.json
│── pnpm-lock.yaml
│── .env (ignorado)
│── src/
│   ├── index.js        # Punto de entrada
│   ├── routes/         # Definición de rutas
│   ├── controllers/    # Lógica de negocio
│   ├── models/         # Modelos de MongoDB
│   └── config/         # Configuración (ej. DB)
```

---

## 🧪 Pruebas rápidas

1. Levanta MongoDB en local o configura tu URI en `.env`.
2. Inicia el servidor:

   ```bash
   pnpm run dev
   ```
3. Abre en tu navegador o con Postman:

   ```
   http://localhost:3000/
   ```

---

## ✅ Buenas prácticas

* Mantener las ramas actualizadas (`git pull`) antes de trabajar.
* Subir commits pequeños y descriptivos.
* Respetar la estructura de carpetas y convenciones de código.
* Configurar ESLint para evitar estilos distintos en el equipo.

---

## 👥 Equipo

Proyecto desarrollado por el equipo **Booking**.
```
EQUIPO: DevCode  
EPICA: Booking 
DOCENTE: Indira
INTEGRANTES:  
1.- Alvarez Wendy Lorena  
2.- Ayca Richard  
3.- Beltrán Johan Marcelo
4.- Butron Juan Adiel  
5.- Mitma Daniel  
6.- Montaño Diego Alejandro  
7.- Phuro Ana Cristina  
8.- Vargas Derick Lisander  
9.- Zambrana Jose Jonatan  
10.- Zurita Andy

