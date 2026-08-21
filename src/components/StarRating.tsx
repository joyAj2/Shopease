import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import colors from '../theme/colors';

interface StarRatingProps {
  rating: number;
  size?: number;
  showValue?: boolean;
}

const StarRating: React.FC<StarRatingProps> = ({ rating, size = 14, showValue = true }) => {
  return (
    <View style={styles.container}>
      <Ionicons name="star" size={size} color={colors.star} />
      {showValue && <Text style={[styles.text, { fontSize: size - 1 }]}>{rating.toFixed(1)}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  text: {
    marginLeft: 4,
    color: colors.textMuted,
    fontWeight: '600',
  },
});

export default StarRating;
