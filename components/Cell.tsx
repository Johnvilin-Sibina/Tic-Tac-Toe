import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, TouchableOpacity } from 'react-native';
import { Player } from '../hooks/useTicTacToe';

interface CellProps {
  value: Player | null;
  onPress: () => void;
  disabled: boolean;
  isWinningCell: boolean;
}

export const Cell: React.FC<CellProps> = ({ value, onPress, disabled, isWinningCell }) => {
  const scaleAnim = useRef(new Animated.Value(0)).current;
  const opacityAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (value) {
      Animated.parallel([
        Animated.spring(scaleAnim, {
          toValue: 1,
          useNativeDriver: true,
          friction: 5,
        }),
        Animated.timing(opacityAnim, {
          toValue: 1,
          duration: 200,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      scaleAnim.setValue(0);
      opacityAnim.setValue(0);
    }
  }, [value, scaleAnim, opacityAnim]);

  return (
    <TouchableOpacity
      style={[styles.cell, isWinningCell && styles.winningCell]}
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.7}
    >
      <Animated.Text
        style={[
          styles.cellText,
          {
            transform: [{ scale: scaleAnim }],
            opacity: opacityAnim,
            color: value === 'X' ? '#FF5E5E' : '#32CD32',
          },
        ]}
      >
        {value}
      </Animated.Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  cell: {
    width: 100,
    height: 100,
    backgroundColor: '#1E1E1E',
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    margin: 5,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  winningCell: {
    backgroundColor: '#333333',
    borderColor: '#FFD700',
    borderWidth: 2,
  },
  cellText: {
    fontSize: 48,
    fontWeight: 'bold',
  },
});
