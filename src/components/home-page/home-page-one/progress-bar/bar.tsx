export default function Bar({ className="" }) {
    return (
        <div className={`Bar ${className}`}>
            <div className="relative">
                <svg className="absolute" xmlns="http://www.w3.org/2000/svg" width="211" height="38" viewBox="0 0 211 38" fill="none">
                    <path d="M79.795 3.05176e-05 L210.5 0 L130.705 38 L0 38 L79.795 3.05176e-05Z" fill="#FF6466"/>
                </svg>
                <svg className="relative" xmlns="http://www.w3.org/2000/svg" width="489" height="38" viewBox="0 0 489 38" fill="none">
                    <path d="M6.63853 36.5L80.1339 1.5H482.361L408.866 36.5H6.63853Z" stroke="#D63335" stroke-width="3"/>
                </svg>
            </div>
        </div>
    )
}