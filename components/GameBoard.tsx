import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useTicTacToe } from '../hooks/useTicTacToe';
import { Cell } from './Cell';

export const GameBoard: React.FC = () => {
  const { board, currentPlayer, winner, winningLine, handlePress, resetGame } = useTicTacToe();

  const getStatusMessage = () => {
    if (winner === 'draw') return "It's a Draw!";
    if (winner) return `Winner: ${winner}`;
    return `Player ${currentPlayer}'s Turn`;
  };

  return (
    <View style={styles.container}>
      <Text style={styles.statusText}>{getStatusMessage()}</Text>
      
      <View style={styles.grid}>
        {board.map((cell, index) => (
          <Cell
            key={index}
            value={cell}
            onPress={() => handlePress(index)}
            disabled={!!cell || !!winner}
            isWinningCell={winningLine?.includes(index) ?? false}
          />
        ))}
      </View>

      <TouchableOpacity style={styles.resetButton} onPress={resetGame}>
        <Text style={styles.resetButtonText}>Reset Game</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  statusText: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#FFFFFF',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    width: 330, // 3 * 100 (cell width) + 6 * 5 (margins)
    justifyContent: 'center',
  },
  resetButton: {
    marginTop: 30,
    backgroundColor: '#007AFF',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  resetButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
});
