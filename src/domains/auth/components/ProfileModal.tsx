import { useAppSelector } from '@/app/store/hooks'
import { selectUser } from '@domains-auth/features/session/authSelectors'

interface ProfileModalProps {
    isOpen: boolean
    onClose: () => void
}

export function ProfileModal({ isOpen, onClose }: ProfileModalProps) {
    const user = useAppSelector(selectUser)

    if (!isOpen) return null

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60"
        >
            <div
                className="w-full max-w-md rounded-2xl bg-slate-800 px-6 pt-3.5 pb-4 shadow-xl"
            >
                <div className="mb-4 flex items-center justify-between">
                    <h2 className="text-2xl text-white">
                        Mi Perfil
                    </h2>
                </div>

                {user && (
                    <div className="space-y-2 mb-4">
                        <div>
                            <p className="text-base text-slate-400">
                                Usuario
                            </p>

                            <p className="font-medium text-white">
                                {user.username}
                            </p>
                        </div>

                        <div>
                            <p className="text-base text-slate-400">
                                Correo
                            </p>

                            <p className="font-medium text-white">
                                {user.email}
                            </p>
                        </div>
                    </div>
                )}

                <div className='w-full flex justify-end'>
                    <button
                        className="w-auto cursor-pointer rounded-lg bg-[#c85048] px-4 pt-1 pb-1.5 text-white hover:bg-[#a82028]"
                        onClick={onClose}
                    >
                        Cerrar
                    </button>
                </div>
            </div>
        </div>
    )
}