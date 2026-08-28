import { useState, useRef, useEffect } from 'react'

export interface DropdownButtonProps {
    label: string
    options: {
        label: string
        onClick: () => void
    }[]
}

export function DropdownButton({ label, options }: DropdownButtonProps): React.ReactElement {
    const [isOpenMenu, setIsOpenMenu] = useState(false)
    const dropdownRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpenMenu(false)
            }
        }

        document.addEventListener("mousedown", handleClickOutside)
        return () => {
            document.removeEventListener("mousedown", handleClickOutside)
        }
    }, [])

    const handleOptionClick = (onClick: () => void) => {
        onClick()
        setIsOpenMenu(false)

    }

    return (
        <div className="relative" ref={dropdownRef}>
            <button className="inline-flex items-center rounded-md bg-slate-700 px-4 py-2 text-white cursor-pointer" onClick={() => setIsOpenMenu(!isOpenMenu)}>
                {label}
            </button>

            {isOpenMenu && (
                <div className="absolute right-0 mt-4 w-48 rounded-md bg-white shadow-lg ring-1 ring-black/5 z-50 overflow-hidden">
                    <div className="py-1" role="menu">
                        {options.map((option) => (
                            <button
                                key={option.label}
                                className="cursor-pointer block px-4 py-2 text-sm text-gray-700 hover:bg-slate-100 hover:text-slate-900 transition-colors"
                                onClick={() => handleOptionClick(option.onClick)}
                            >
                                {option.label}
                            </button>
                        ))}
                    </div>
                </div>
            )}
        </div>
    )
}