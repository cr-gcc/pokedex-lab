import { createBrowserRouter } from "react-router";
import { lazy } from 'react'

import { HomePage } from "@domains-pokemon/pages/HomePage";
import { PokemonDetailPage } from "@domains-pokemon/pages/PokemonDetailPage";
import { AboutPage } from "@domains-pokemon/pages/AboutPage";
import { LoginPage } from "@domains-auth/pages/LoginPage";
import { RegisterPage } from "@domains-auth/pages/RegisterPage";
import { RootLayout } from "@layouts/RootLayout";
import { ProtectedRoute } from "./ProtectedRoute";
import { GuestRoute } from "./GuestRoute";

const FavoritesPage = lazy(() => import("@domains-pokemon/pages/FavoritesPage"))

export const router = createBrowserRouter([

    {
        element: <GuestRoute />,
        children: [
            {
                path: '/login',
                element: <LoginPage />,
            },
            {
                path: '/register',
                element: <RegisterPage />,
            },
        ]
    },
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
                path: 'about',
                element: <AboutPage />,
            },
            {
                element: <ProtectedRoute />,
                children: [
                    {
                        path: 'favorites',
                        element: <FavoritesPage />,
                    }
                ]
            }
        ]
    }
])