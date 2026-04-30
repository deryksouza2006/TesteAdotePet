import React from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { MaterialCommunityIcons, Ionicons } from '@expo/vector-icons';
import { RootStackParamList } from '../navigation/AppNavigator';
import { Species } from '../types/Pet';

type DetailsScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'DetailsScreen'>;
type DetailsScreenRouteProp = RouteProp<RootStackParamList, 'DetailsScreen'>;

interface Props {
  navigation: DetailsScreenNavigationProp;
  route: DetailsScreenRouteProp;
}

const PRIMARY_COLOR = '#0d5f6e';

// Species label translation
const speciesLabel: Record<Species, string> = {
  dog: 'Cachorro',
  cat: 'Gato',
  fish: 'Peixe',
  bird: 'Pássaro',
  rodent: 'Roedor',
};

// Species icon mapping using MaterialCommunityIcons
const speciesIcon: Record<Species, React.ComponentProps<typeof MaterialCommunityIcons>['name']> = {
  dog: 'dog',
  cat: 'cat',
  fish: 'fish',
  bird: 'bird',
  rodent: 'rodent',
};

export default function DetailsScreen({ navigation, route }: Props) {
  const { pet } = route.params;

  const handleAdopt = () => {
    navigation.navigate('FormScreen', { pet });
  };

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Pet image */}
        <Image source={{ uri: pet.image }} style={styles.heroImage} resizeMode="cover" />

        {/* Info card */}
        <View style={styles.infoCard}>
          <Text style={styles.petName}>{pet.name}</Text>

          {/* Age and breed row */}
          <View style={styles.metaRow}>
            <Ionicons name="calendar-outline" size={16} color="#6b7f86" />
            <Text style={styles.metaText}>{pet.age}</Text>
            <View style={styles.metaDivider} />
            <MaterialCommunityIcons
              name={speciesIcon[pet.species]}
              size={18}
              color="#6b7f86"
            />
            <Text style={styles.metaText}>{pet.breed}</Text>
          </View>

          {/* Species badge */}
          <View style={styles.speciesBadge}>
            <MaterialCommunityIcons
              name={speciesIcon[pet.species]}
              size={14}
              color={PRIMARY_COLOR}
            />
            <Text style={styles.speciesBadgeText}>{speciesLabel[pet.species]}</Text>
          </View>

          {/* Description section */}
          <Text style={styles.descriptionTitle}>Sobre o {pet.name}</Text>
          <Text style={styles.descriptionText}>{pet.description}</Text>
        </View>
      </ScrollView>

      {/* Adopt button */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.adoptButton} onPress={handleAdopt} activeOpacity={0.85}>
          <MaterialCommunityIcons name="paw" size={22} color="#ffffff" />
          <Text style={styles.adoptButtonText}>Quero Adotar!</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f4f6',
  },
  heroImage: {
    width: '100%',
    height: 280,
    backgroundColor: '#d0e8ec',
  },
  infoCard: {
    backgroundColor: '#ffffff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    marginTop: -20,
    paddingHorizontal: 24,
    paddingTop: 28,
    paddingBottom: 100,
    minHeight: 300,
  },
  petName: {
    fontSize: 28,
    fontWeight: '800',
    color: '#1a2e35',
    marginBottom: 12,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    gap: 6,
  },
  metaText: {
    fontSize: 15,
    color: '#6b7f86',
  },
  metaDivider: {
    width: 1,
    height: 16,
    backgroundColor: '#d0dde2',
    marginHorizontal: 6,
  },
  speciesBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: '#e6f4f7',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    gap: 4,
    marginBottom: 20,
  },
  speciesBadgeText: {
    fontSize: 13,
    color: PRIMARY_COLOR,
    fontWeight: '600',
  },
  descriptionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: PRIMARY_COLOR,
    marginBottom: 8,
  },
  descriptionText: {
    fontSize: 15,
    color: '#4a5f68',
    lineHeight: 24,
  },
  buttonContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#ffffff',
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 28,
    borderTopWidth: 1,
    borderTopColor: '#eef1f3',
  },
  adoptButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: PRIMARY_COLOR,
    borderRadius: 14,
    paddingVertical: 16,
    gap: 10,
  },
  adoptButtonText: {
    fontSize: 17,
    fontWeight: '700',
    color: '#ffffff',
    letterSpacing: 0.3,
  },
});
