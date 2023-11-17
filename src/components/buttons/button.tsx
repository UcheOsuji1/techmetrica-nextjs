import Link from "next/link";

interface ButtonProps {
    children?: React.ReactNode;
    className?: string;
    link?: string;
    type?: "button" | "submit" | "reset" | undefined;
}

const Button: React.FC<ButtonProps> = ({ children, className, link='#', type }) => {
    return (
        <button type={type}>
            <Link href={link} className={`Button ${className}`}>
                {children}
            </Link>
        </button>
    )
}

export default Button;