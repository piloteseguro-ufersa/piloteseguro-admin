export default function MedalIcon(props: React.SVGProps<SVGSVGElement>) {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            height="1em"
            width="1em"
            {...props}
        >
            {/* Taça - centralizada e aumentada */}
            <path
                d="M7 3H17V6C17 8 15.5 10 13 10H11C8.5 10 7 8 7 6V3Z"
                fill="#F1C40F"
            />
            {/* Alças - ajustadas para ocupar mais espaço */}
            <path
                d="M3 6H6C6 9 8.5 11.5 11 11.5V13H9V15H15V13H13V11.5C15.5 11.5 18 9 18 6H21C21 10 17.5 13 13.5 13V14.5H16V16.5H8V14.5H10.5V13C6.5 13 3 10 3 6Z"
                fill="#D4AC0D"
            />
            {/* Base maior */}
            <rect x="9" y="17" width="6" height="2" fill="#B7950B" />
            <rect x="8" y="19" width="8" height="2" fill="#7D6608" />
        </svg>
    )
}
