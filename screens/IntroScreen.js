import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated, Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

// Generate random gold sparkles
const NUM_SPARKLES = 30;
const createSparkles = () => {
  let sparkles = [];
  for (let i = 0; i < NUM_SPARKLES; i++) {
    sparkles.push({
      key: i,
      left: Math.random() * width,
      top: Math.random() * height,
      size: Math.random() * 4 + 2,
      delay: Math.random() * 4000,
    });
  }
  return sparkles;
};

const sparkles = createSparkles();

export default function IntroScreen({ navigation }) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const buttonScale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1500,
      useNativeDriver: true,
    }).start();

    // Button bounce loop
    Animated.loop(
      Animated.sequence([
        Animated.timing(buttonScale, {
          toValue: 1.05,
          duration: 600,
          useNativeDriver: true,
        }),
        Animated.timing(buttonScale, {
          toValue: 1,
          duration: 600,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  return (
    <View style={styles.container}>
      {/* Gold sparkles */}
      {sparkles.map(({ key, left, top, size, delay }) => (
        <Animated.View
          key={key}
          style={[
            styles.sparkle,
            {
              left,
              top,
              width: size,
              height: size,
              opacity: fadeAnim.interpolate({
                inputRange: [0, 1],
                outputRange: [0, 1],
              }),
              // Adding flicker effect using delay and opacity oscillation
              transform: [
                {
                  scale: fadeAnim.interpolate({
                    inputRange: [0, 0.5, 1],
                    outputRange: [1, 1.5, 1],
                  }),
                },
              ],
            },
          ]}
        />
      ))}

      <Animated.View style={[styles.contentContainer, { opacity: fadeAnim }]}>
        <Text style={styles.logo}>GirlUp</Text>
        <Text style={styles.tagline}>Rise. Empower. Glow.</Text>

        <Animated.View style={{ transform: [{ scale: buttonScale }] }}>
          <TouchableOpacity
            style={styles.button}
            activeOpacity={0.8}
            onPress={() => navigation.navigate('main')}
          >
            <Text style={styles.buttonText}>Get Empowered 💫</Text>
          </TouchableOpacity>
        </Animated.View>
      </Animated.View>
    </View>
  );
}

const ROSE_GOLD = '#B76E79';
const MINT_GREEN = '#D0F0C0';
const CHARCOAL = '#2C2C2C';
const GOLD_SPARKLE = '#FFD700';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor:MINT_GREEN ,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  sparkle: {
    position: 'absolute',
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(180, 162, 222, 0.9)', // Lavender sparkle color
    shadowColor: '#b4a2de',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 6,
    
  },
  contentContainer: {
    alignItems: 'center',
    paddingHorizontal: 30,
  },
  logo: {
    fontSize: 56,
    fontWeight: '900',
    color: CHARCOAL,
    fontFamily: 'Georgia',
    marginBottom: 12,
  },
  tagline: {
    fontSize: 22,
    fontWeight: '600',
    color: CHARCOAL,
    marginBottom: 50,
    fontStyle: 'italic',
  },
  button: {
    backgroundColor: ROSE_GOLD,
    paddingVertical: 14,
    paddingHorizontal: 48,
    borderRadius: 30,
    elevation: 5,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },
});
