# 🧪 Pokédex Lab — Redux Toolkit & RTK Query

> **Laboratorio de aprendizaje** · React 19 · TypeScript · Redux Toolkit · RTK Query · Redux Persist · React Hook Form · Zod · TailwindCSS v4 · Vite

Un proyecto exploratorio construido para dominar el ecosistema moderno de **gestión de estado global** en React. Consume la [PokéAPI](https://pokeapi.co/) pública para demostrar patrones de producción en un contexto divertido y familiar.

🔗 **[Demo en vivo →](https://your-vercel-url.vercel.app)** &nbsp;·&nbsp; 🧑‍💻 Hecho con fines de aprendizaje

---

## ✨ ¿Qué se practica aquí?

| Concepto | Implementación |
|---|---|
| **Redux Toolkit (RTK)** | `configureStore`, slices, typed hooks (`useAppDispatch` / `useAppSelector`) |
| **RTK Query** | `createApi` + `fetchBaseQuery`, caché automática, `transformResponse` |
| **Redux Persist** | Persistencia selectiva de slices (`favorites`, `auth`) en `localStorage` |
| **React Hook Form + Zod** | Validación de formularios con schema-first approach |
| **Feature-sliced architecture** | Organización por dominio (`pokemon/`, `auth/`) con capas `api/`, `features/`, `components/`, `pages/` |
| **Skeleton screens** | UX de carga con `animate-pulse` mientras RTK Query resuelve |
| **Protected routes** | Navegación condicional basada en estado de sesión del store |

---

## 🗂️ Arquitectura del proyecto

```
src/
├── app/
│   ├── store/          # configureStore + persistor
│   └── router/         # React Router v7 con rutas protegidas
├── domains/
│   ├── pokemon/
│   │   ├── api/        # RTK Query: pokemonApi (getPokemonList, getPokemonDetail)
│   │   ├── features/   # Redux slice: favorites (persistido)
│   │   ├── components/ # PokémonCard, PokemonDetailSkeleton, ...
│   │   ├── pages/      # PokemonListPage, PokemonDetailPage
│   │   └── types/      # Tipos TypeScript del dominio
│   └── auth/
│       ├── features/   # Redux slice: session (persistido)
│       ├── schemas/    # Esquemas Zod para login/registro
│       └── pages/      # LoginPage, RegisterPage
└── components/         # Componentes UI reutilizables
```

---

## 🧠 Decisiones técnicas destacadas

### Store con doble estrategia de estado
```ts
// RTK Query → caché automática de peticiones (no persiste)
[pokemonApi.reducerPath]: pokemonApi.reducer,

// Redux Toolkit + redux-persist → estado de negocio persistido
favorites: persistReducer(favoritesPersistConfig, favoritesReducer),
auth:      persistReducer(authPersistConfig, authReducer),
```

> **Por qué importa:** Separar el estado de servidor (RTK Query) del estado de cliente (slices) es la práctica recomendada en equipos de producción.

### Validación con Zod + React Hook Form
```ts
const schema = z.object({
  email:    z.string().email(),
  password: z.string().min(8),
});
// hookform/resolvers conecta el schema directamente a useForm
```

---

## 🚀 Correr localmente

```bash
# 1. Clonar e instalar dependencias
git clone https://github.com/tu-usuario/redux-demo.git
cd redux-demo
npm install

# 2. Dev server
npm run dev
```

---

## 🛠️ Stack tecnológico

![React](https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript_6-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Redux](https://img.shields.io/badge/Redux_Toolkit-593D88?style=for-the-badge&logo=redux&logoColor=white)
![Vite](https://img.shields.io/badge/Vite_8-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)

| Categoría | Tecnología |
|---|---|
| UI Framework | React 19 |
| Lenguaje | TypeScript 6 |
| Bundler | Vite 8 |
| Estado global | Redux Toolkit 2 + React Redux 9 |
| Caché / fetching | RTK Query |
| Persistencia | Redux Persist 6 |
| Formularios | React Hook Form 7 + Zod 4 |
| Estilos | TailwindCSS v4 |
| Routing | React Router v8 |
| Deploy | Vercel |

---

## 📚 Conceptos explorados (por si buscas ejemplos de código)

- ✅ `createSlice` + `PayloadAction` tipado
- ✅ `createApi` con endpoints `query` y `transformResponse`
- ✅ Hooks tipados: `useAppDispatch` / `useAppSelector`
- ✅ `persistReducer` + `PersistGate` para rehidratación
- ✅ `serializableCheck` con acciones ignoradas de redux-persist
- ✅ Skeleton screens alineados al layout real
- ✅ Arquitectura domain-driven con separación por capas

---

## 📝 Notas

Este repositorio es un **laboratorio personal de aprendizaje**. El objetivo no es construir un producto, sino entender a fondo cada herramienta antes de usarla en proyectos reales. Cada decisión de arquitectura está tomada conscientemente para explorar las mejores prácticas de la industria.

---

<p align="center">Hecho con ☕ y muchas batallas de Pokémon</p>
