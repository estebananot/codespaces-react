# React Codespace App 🚀

Este proyecto es una adaptación del template oficial de React para Codespaces, configurado con **TypeScript**, **Tailwind CSS**, y animaciones mediante **Framer Motion**. Está listo para entrega de prueba técnica o como base de portafolio.

## ✍️ Descripción
Después de iniciar sesión con credenciales válidas (usuario: `admin`, contraseña: `1234`), el usuario accede a una lista paginada de álbumes obtenida desde la API pública [`https://jsonplaceholder.typicode.com/albums`](https://jsonplaceholder.typicode.com/albums). El componente de login valida entradas y muestra errores, y la tabla carga 10 registros por página con botón “Ver más”. Además incluye animaciones de transición entre pantallas, skeleton loaders y estilos modernos.

## 🛠 Tecnologías
- React + TypeScript  
- Vite  
- Tailwind CSS  
- Framer Motion  
- Alias de importación configurado para `@/…`
- Componentes funcionales separados (`Login`, `Albums`)

## 🚀 Instalación y uso
# Clona el repositorio
```bash
git clone https://github.com/estebananot/codespaces-react.git
cd codespaces-react
```
# Instala dependencias
```bash
npm install
```
# Inicia entorno de desarrollo
```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) (o el puerto indicado por Vite) para visualizar la aplicación.

## 🧪 Credenciales de acceso

* Usuario: `admin`
* Contraseña: `1234`

## 🔍 Funcionalidades implementadas

* Formulario de login con validación de campos obligatorios
* Estado de carga al procesar el login
* Transiciones animadas entre login y dashboard con Framer Motion
* Tabla de álbumes con paginación (“Ver más”)
* Skeleton loader durante carga de datos
* Configuración de alias `@` para imports desde `src`
* Tailwind para estilos modernos y responsivos

## ✅ Buenas prácticas

* Uso de TypeScript para tipado estático
* Archivos `.tsx` para componentes de React
* Componentización clara y separada
* Configuración funcional de Vite con soporte JSX
* Estilos escalables con Tailwind
* Animaciones suaves y feedback visual

## 📝 Licencia

Este proyecto usa la licencia MIT — ver archivo `LICENSE` para más detalles.
