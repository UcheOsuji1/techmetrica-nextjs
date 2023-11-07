export default function Star({ className="", filled=false }) {
    return (
        <div className={`Star ${className}`}>
            
            {filled ? 
                <svg xmlns="http://www.w3.org/2000/svg" width="27" height="25" viewBox="0 0 27 25" fill="none">
                    <path d="M13.5 0L16.5309 9.32827H26.3393L18.4042 15.0935L21.4351 24.4217L13.5 18.6565L5.5649 24.4217L8.59584 15.0935L0.660737 9.32827H10.4691L13.5 0Z" fill="#FFD700"/>
                </svg>
                :
                <svg xmlns="http://www.w3.org/2000/svg" width="27" height="25" viewBox="0 0 27 25" fill="none">
                    <path d="M13.5 1.61804L16.0554 9.48278L16.1677 9.82827H16.5309H24.8004L18.1103 14.689L17.8164 14.9025L17.9286 15.248L20.484 23.1127L13.7939 18.252L13.5 18.0385L13.2061 18.252L6.51596 23.1127L9.07137 15.248L9.18362 14.9025L8.88973 14.689L2.19958 9.82827H10.4691H10.8323L10.9446 9.48278L13.5 1.61804Z" stroke="#FFD700"/>
                </svg>
            }
        </div>
    )
}