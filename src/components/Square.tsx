import type { SquareValue } from "../types/game";

interface SquareProps {
    value: SquareValue;
    onClick: () => void;
}

function Square({value, onClick} :SquareProps){
    return (
        <button
            className={`square ${value === "X" ? "square-x" : value === "O" ? "square-o" : ""}`}
            onClick={onClick}
            disabled={value !== null}
        >
            {value}
        </button>
    );
}

export default Square;