export default function Bar({ className="" }) {
    return (
        <div className={`Bar ${className}`}>
            <div className="relative">
                <svg className="absolute" xmlns="http://www.w3.org/2000/svg" width="211" height="38" viewBox="0 0 211 38" fill="none">
                    <path d="M 79.795 0 L 210 0 L 130.705 38 L 0 38 L 79.795 0 Z" fill="#FF6466"/>
                </svg>
                <svg className="relative" xmlns="http://www.w3.org/2000/svg" width="489" height="38" viewBox="0 0 489 38" fill="none">
                    <path d="M 6.6385 36.5 L 80.1339 1.5 H 482 L 408.866 36.5 H 6.6385 Z" stroke="#D63335" stroke-width="3"/>
                </svg>
            </div>
        </div>
    )
}