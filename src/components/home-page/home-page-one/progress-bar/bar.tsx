import "./progress-bar"
export default function Bar({ className="", level=0}) {
    return (
        <div className={`Bar ${className}`}>
            <div className="relative">
                <svg className="absolute filling-svg" xmlns="http://www.w3.org/2000/svg" width="489" height="38" viewBox="0 0 489 38" fill="none">
                    <path d={`M 79.795 0 L ${84 + (10 * (40 * level))} 0 L ${5 + (10 * (40 * level))} 38 L 0 38 L 79.795 0 Z`} fill="#FF6466"/>
                </svg>
                <svg className="relative" xmlns="http://www.w3.org/2000/svg" width="489" height="38" viewBox="0 0 489 38" fill="none">
                    <path d="M 6.6385 36.5 L 80.1339 1.5 H 482 L 408.866 36.5 H 6.6385 Z" stroke="#D63335" stroke-width="3"/>
                </svg>
            </div>
        </div>
    )
}