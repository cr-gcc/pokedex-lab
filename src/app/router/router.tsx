import { createBrowserRouter } from "react-router";
import { HomePage } from "@domains-pokemon/pages/HomePage";
import { PokemonDetailPage } from "@domains-pokemon/pages/PokemonDetailPage";
import { FavoritesPage } from "@domains-pokemon/pages/FavoritesPage";
import { RootLayout } from "@layouts/RootLayout";

export const router = createBrowserRouter([
    {
        path: '/',
        element: <RootLayout />,
        children: [
            {
                index: true,
                element: <HomePage />,
            },
            {
                path: 'pokemon/:id',
                element: <PokemonDetailPage />,
            },
            {
                path: 'favorites',
                element: <FavoritesPage />,
            }
        ]
    }
])