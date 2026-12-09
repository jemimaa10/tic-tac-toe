import type { GameBoard } from "../types/game";
import Square from "./Square";

interface BoardProps {
    board : GameBoard;
    onSquareClick: (index: number) => void;
}

function Board({board, onSquareClick}: BoardProps){
    return (
        <div className="board">
            {board.map((value, index) =>(
                <Square
                    key={index}
                    value={value}
                    onClick={()=> onSquareClick(index)}
                />
            ))}
        </div>
    );
}

export default Board;
