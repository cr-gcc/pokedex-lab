import { useState, useRef, useEffect } from 'react'

export interface DropdownButtonProps {
    label: string
    className?: string
    options: {
        label: string
        iconClassName?: string
        onClick: () => void
    }[]
}

const DEFAULT_STYLES = "inline-flex items-center rounded-md bg-slate-700 px-4 py-2 text-white cursor-pointer";

export function DropdownButton({ label, className = DEFAULT_STYLES, options }: DropdownButtonProps): React.ReactElement {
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
            <button className={className} onClick={() => setIsOpenMenu(!isOpenMenu)}>
                {label}
            </button>

            {isOpenMenu && (
                <div className="absolute bg-[#c85048] text-white right-0 mt-1.5 w-max max-w-48 rounded-md shadow-lg ring-1 ring-black/5 z-50 overflow-hidden">
                    <div className="py-1" role="menu">
                        {options.map((option) => (
                            <button
                                key={option.label}
                                className="cursor-pointer block w-full text-left whitespace-normal px-4 py-1 text-base text-gray-300 hover:text-white transition-colors"
                                onClick={() => handleOptionClick(option.onClick)}
                            >
                                {option.iconClassName && <span className={option.iconClassName + " mr-1"}></span>} {option.label}
                            </button>
                        ))}
                    </div>
                </div>
            )}
        </div>
    )
}