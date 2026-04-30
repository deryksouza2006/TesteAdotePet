import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { RootStackParamList } from '../navigation/AppNavigator';
import PetCard from '../components/PetCard';
import petsData from '../data/pets.json';
import { Pet } from '../types/Pet';

type HomeScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'HomeScreen'>;

interface Props {
  navigation: HomeScreenNavigationProp;
}

const pets = petsData as Pet[];

const PRIMARY_COLOR = '#0d5f6e';

export default function HomeScreen({ navigation }: Props) {
  const handlePetPress = (pet: Pet) => {
    navigation.navigate('DetailsScreen', { pet });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={PRIMARY_COLOR} />

      {/* Header */}
      <View style={styles.header}>
        <MaterialCommunityIcons name="paw" size={28} color="#ffffff" />
        <Text style={styles.headerTitle}>AdotePet</Text>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Subtitle */}
        <View style={styles.subtitleContainer}>
          <Text style={styles.subtitle}>
            Escolha abaixo o seu futuro{'\n'}melhor amigo ❤️
          </Text>
        </View>

        {/* Pet list using .map() */}
        {pets.map((pet: Pet) => (
          <PetCard key={pet.id} pet={pet} onPress={handlePetPress} />
        ))}

        <View style={styles.bottomSpacing} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: PRIMARY_COLOR,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: PRIMARY_COLOR,
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 16,
    gap: 10,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#ffffff',
    letterSpacing: 0.5,
  },
  scrollView: {
    flex: 1,
    backgroundColor: '#f0f4f6',
    borderTopLeftRadius: 0,
    borderTopRightRadius: 0,
  },
  scrollContent: {
    paddingTop: 8,
  },
  subtitleContainer: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  subtitle: {
    fontSize: 15,
    color: '#0d5f6e',
    textAlign: 'center',
    lineHeight: 22,
    fontWeight: '500',
  },
  bottomSpacing: {
    height: 24,
  },
});
