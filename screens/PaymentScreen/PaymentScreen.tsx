import React from 'react';
import { View, StyleSheet } from 'react-native';
import { SwipeButton } from '@/components/SwipeButton';

export function PaymentScreen() {
  return (
    <View style={styles.container}>
      <SwipeButton
        label="Swipe to Pay"
        onSuccess={() => console.log('Payment is done')}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
