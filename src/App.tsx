import { Suspense } from 'react'
import { RouterProvider } from 'react-router'
import { router } from '@app/router/router'
import { SplashScreenLoading } from '@components/ui/SplashScreenLoading'

function App() {

    return (
        <Suspense fallback={<SplashScreenLoading />}>
            <RouterProvider router={router} />
        </Suspense>
    )
}

export default App
