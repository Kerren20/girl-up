import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image, ImageBackground } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { ProgressBar } from 'react-native-paper';
import { Ionicons } from '@expo/vector-icons';

const HomeScreen = () => {
  const navigation = useNavigation();

  return (
<ImageBackground
    source={require('../assets/images/babe.jpg')}
    style={styles.container}
    resizeMode="cover"
    blurRadius={9}
    opacity={0.9}
    >
    <ScrollView style={styles.container}>
      {/* Welcome Banner */}
      <View style={styles.banner}>
        <Text style={styles.greeting}>Hello, Beautiful 👋</Text>
        <Text style={styles.affirmation}>You are powerful. You are enough.</Text>
        <Text style={{fontSize:20,fontFamily: 'Georgia',}}> “You are the author of your own story. Keep writing.”</Text>
      </View>

      {/* Daily Motivation Card */}
      <View style={styles.motivationCard}>
        <Text style={styles.quote}>
          "She remembered who she was and the game changed."
        </Text>
      </View>

      {/* Quick Access Buttons */}
      <View style={styles.quickAccessContainer}>
        <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('Booking')}>
          <Text style={styles.cardText}>💅 Book Session</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('Inspire')}>
          <Text style={styles.cardText}>💬 Inspire Me</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('Profile')}>
          <Text style={styles.cardText}>👑 Profile</Text>
        </TouchableOpacity>
      </View>

      {/* Upcoming Appointment */}
      <View style={styles.appointmentCard}>
        <Text style={styles.appointmentText}>Upcoming: Hair Styling - Sat, 3 PM</Text>
        <TouchableOpacity onPress={() => navigation.navigate('Booking')}>
          <Text style={styles.editText}>View / Edit</Text>
        </TouchableOpacity>
      </View>

      {/* Empowerment Feed (Optional) */}
      <Text style={styles.sectionTitle}>GirlUp Vibes 💖</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <Image style={styles.feedImage} source={require('../assets/images/o1.jpg')} />
        <Image style={styles.feedImage} source={require('../assets/images/o1a.avif')} />
        <Image style={styles.feedImage} source={require('../assets/images/03.jpg')} />
      </ScrollView>

      {/* Daily Tip */}
    <View style={styles.tipCard}>
    <Text style={styles.sectionTitle}>💡 Daily Tip</Text>
    <Text style={styles.tipText}>Confidence is the hairstyle you wear best.</Text>
    </View>

    {/* Mood Playlist Button */}
    <TouchableOpacity style={styles.musicCard} onPress={() => navigation.navigate('Playlist')}>
    <Ionicons name="musical-notes-outline" size={24} color="#B76E79" />
    <Text style={styles.cardText}>GirlUp Mood Playlist 🎧</Text>
    </TouchableOpacity>

    {/* Voice Motivation Button */}
    <TouchableOpacity style={styles.voiceCard} onPress={() => navigation.navigate('Inspire')}>
    <Ionicons name="mic-outline" size={22} color="#B76E79" />
    <Text style={styles.cardText}>Play Voice Quote 🔊</Text>
    </TouchableOpacity>

    {/* Glow Meter */}
    <View style={styles.meterCard}>
    <Text style={styles.sectionTitle}>🌟 Glow Meter</Text>
    <Text style={styles.tipText}>You're 75% to your glow goal!</Text>
    <ProgressBar progress={0.75} color={'#B76E79'} style={{ height: 10, borderRadius: 10 }} />
    </View>

    {/* Spacer */}
    <View style={{ height: 50 }} />
    
    </ScrollView>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  banner: {
    marginBottom: 20,
  },
  greeting: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#B76E79', // Rose Gold text
    marginTop: 50,
  },
  affirmation: {
    fontSize: 16,
    color: '#444',
    marginTop: 5,
  },
  motivationCard: {
    backgroundColor: '#FFF0F6',
    padding: 20,
    borderRadius: 12,
    marginBottom: 20,
    shadowColor: '#DDA0DD',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  quote: {
    fontStyle: 'italic',
    fontSize: 16,
    color: '#8B5E83',
  },
  quickAccessContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  card: {
    backgroundColor: '#FFF',
    borderRadius: 10,
    padding: 15,
    flex: 1,
    marginHorizontal: 5,
    alignItems: 'center',
    shadowColor: '#C0C0C0',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  cardText: {
    color: '#B76E79',
    fontWeight: '600',
  },
  appointmentCard: {
    backgroundColor: '#F7F7F7',
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
  },
  appointmentText: {
    color: '#444',
    fontSize: 15,
  },
  editText: {
    color: '#B76E79',
    marginTop: 5,
    fontWeight: '600',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#8B5E83',
    marginBottom: 10,
  },
  feedImage: {
    width: 140,
    height: 140,
    borderRadius: 12,
    marginRight: 10,
  },
  tipCard: {
    backgroundColor: '#FFF6F9',
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
    marginTop: 15,
  },
  tipText: {
    fontSize: 15,
    color: '#444',
    marginTop: 5,
  },
  musicCard: {
    backgroundColor: '#E8F8F5',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 10,
    marginBottom: 15,
  },
  voiceCard: {
    backgroundColor: '#F2ECF6',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 10,
    marginBottom: 20,
  },
  meterCard: {
    backgroundColor: '#FFF0F5',
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
  },

});

export default HomeScreen;
