import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import { PersistGate } from 'redux-persist/integration/react'
import { store, persistor } from '@app/store/store.ts'
import './index.css'
import App from '@/App.tsx'

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <Provider store={store}>
            <PersistGate
                persistor={persistor}
                loading={<div>Loading...</div>}
            >
                <App />
            </PersistGate>
        </Provider>
    </StrictMode>
)
