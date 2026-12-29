function AnalogClock() {
    return (
        <svg
            width="110"
            height="110"
            viewBox="0 0 100 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
        >
            {/* Soat chiziqchalari */}
            {Array.from({ length: 12 }).map((_, i) => (
                <line
                    key={i}
                    x1="50"
                    y1="7"
                    x2="50"
                    y2={i % 3 === 0 ? "15" : "11"}
                    stroke={i === 3 ? "#60A5FA" : "#94A3B8"}
                    strokeWidth="2"
                    strokeLinecap="round"
                    transform={`rotate(${i * 30} 50 50)`}
                />
            ))}

            {/* Soat mili */}
            <line
                x1="50"
                y1="50"
                x2="50"
                y2="29"
                stroke="#E2E8F0"
                strokeWidth="2"
                strokeLinecap="round"
            />

            {/* Daqiqa mili */}
            <line
                x1="50"
                y1="50"
                x2="69"
                y2="59"
                stroke="#E2E8F0"
                strokeWidth="2"
                strokeLinecap="round"
            />

            {/* Sekund mili */}
            <line
                x1="50"
                y1="50"
                x2="50"
                y2="19"
                stroke="#60A5FA"
                strokeWidth="1.5"
                strokeLinecap="round"
            />

            {/* Markaziy nuqta */}
            <circle cx="50" cy="50" r="2.5" fill="#60A5FA" />
        </svg>
    )
}

export default AnalogClock