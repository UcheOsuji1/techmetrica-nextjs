import { FC } from 'react'
import './OrangeButton.css'

interface OrangeButton {
    children: React.ReactNode,
    className?: string,
    id?: string,
    onClick?: () => void,
    data?: {}
}

const OrangeButton: FC<OrangeButton> = ({children, className="", id, onClick = () => {}, data={}}) => {
    return (
        <button id={id} className={`OrangeButton ${className}`.trim()} onClick={onClick}>
            {children}
        </button>
    )
}

export default OrangeButton