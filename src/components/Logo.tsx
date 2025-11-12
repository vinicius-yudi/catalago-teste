import './Logo.css';



// Implementação sem React.FC
export function Logo(){
    return (
        <a
            href="/"
            className="logo"
        >
            <span className="logo-text">offshore</span><span className="logo-dot">dot.</span>
        </a>
    );
}

