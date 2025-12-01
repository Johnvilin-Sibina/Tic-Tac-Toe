import { useCallback, useState } from 'react';

export type Player = 'X' | 'O';
export type BoardState = (Player | null)[];
export type Winner = Player | 'draw' | null;

const WINNING_COMBINATIONS = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

export const useTicTacToe = () => {
  const [board, setBoard] = useState<BoardState>(Array(9).fill(null));
  const [currentPlayer, setCurrentPlayer] = useState<Player>('X');
  const [winner, setWinner] = useState<Winner>(null);
  const [winningLine, setWinningLine] = useState<number[] | null>(null);

  const checkWinner = useCallback((currentBoard: BoardState) => {
    for (const combination of WINNING_COMBINATIONS) {
      const [a, b, c] = combination;
      if (
        currentBoard[a] &&
        currentBoard[a] === currentBoard[b] &&
        currentBoard[a] === currentBoard[c]
      ) {
        return { winner: currentBoard[a], line: combination };
      }
    }

    if (!currentBoard.includes(null)) {
      return { winner: 'draw', line: null };
    }

    return null;
  }, []);

  const handlePress = useCallback(
    (index: number) => {
      if (board[index] || winner) return;

      const newBoard = [...board];
      newBoard[index] = currentPlayer;
      setBoard(newBoard);

      const result = checkWinner(newBoard);

      if (result) {
        setWinner(result.winner as Winner);
        setWinningLine(result.line);
      } else {
        setCurrentPlayer((prev) => (prev === 'X' ? 'O' : 'X'));
      }
    },
    [board, currentPlayer, winner, checkWinner]
  );

  const resetGame = useCallback(() => {
    setBoard(Array(9).fill(null));
    setCurrentPlayer('X');
    setWinner(null);
    setWinningLine(null);
  }, []);

  return {
    board,
    currentPlayer,
    winner,
    winningLine,
    handlePress,
    resetGame,
  };
};
