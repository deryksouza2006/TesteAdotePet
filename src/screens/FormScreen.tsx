import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { MaterialCommunityIcons, Ionicons } from '@expo/vector-icons';
import { RootStackParamList } from '../navigation/AppNavigator';

type FormScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'FormScreen'>;
type FormScreenRouteProp = RouteProp<RootStackParamList, 'FormScreen'>;

interface Props {
  navigation: FormScreenNavigationProp;
  route: FormScreenRouteProp;
}

const PRIMARY_COLOR = '#0d5f6e';

export default function FormScreen({ navigation, route }: Props) {
  const { pet } = route.params;

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = () => {
    if (!fullName.trim() || !email.trim() || !phone.trim() || !address.trim() || !message.trim()) {
      Alert.alert('Atenção', 'Por favor, preencha todos os campos antes de enviar.');
      return;
    }

    Alert.alert(
      'Solicitação Enviada! 🐾',
      `Obrigado, ${fullName.split(' ')[0]}! Sua solicitação para adotar ${pet.name} foi recebida. Entraremos em contato em breve.`,
      [
        {
          text: 'OK',
          onPress: () => {
            navigation.reset({
              index: 0,
              routes: [{ name: 'HomeScreen' }],
            });
          },
        },
      ]
    );
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
    >
      {/* Header section */}
      <View style={styles.headerSection}>
        <View style={styles.iconCircle}>
          <MaterialCommunityIcons name="paw" size={32} color="#ffffff" />
        </View>
        <View style={styles.headerTexts}>
          <Text style={styles.formTitle}>Solicitação: Adotar {pet.name}</Text>
          <Text style={styles.formSubtitle}>
            Preencha os dados abaixo para enviar{'\n'}sua solicitação de adoção.
          </Text>
        </View>
      </View>

      {/* Form fields */}
      <View style={styles.fieldsContainer}>
        {/* Full name */}
        <View style={styles.inputWrapper}>
          <Ionicons name="person-outline" size={20} color="#9ab0b8" style={styles.inputIcon} />
          <TextInput
            style={styles.input}
            placeholder="Seu nome completo"
            placeholderTextColor="#aab4bc"
            value={fullName}
            onChangeText={setFullName}
            autoCapitalize="words"
          />
        </View>

        {/* Email */}
        <View style={styles.inputWrapper}>
          <MaterialCommunityIcons name="email-outline" size={20} color="#9ab0b8" style={styles.inputIcon} />
          <TextInput
            style={styles.input}
            placeholder="Seu e-mail"
            placeholderTextColor="#aab4bc"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />
        </View>

        {/* Phone */}
        <View style={styles.inputWrapper}>
          <MaterialCommunityIcons name="phone-outline" size={20} color="#9ab0b8" style={styles.inputIcon} />
          <TextInput
            style={styles.input}
            placeholder="Seu telefone"
            placeholderTextColor="#aab4bc"
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
          />
        </View>

        {/* Address */}
        <View style={styles.inputWrapper}>
          <Ionicons name="home-outline" size={20} color="#9ab0b8" style={styles.inputIcon} />
          <TextInput
            style={styles.input}
            placeholder="Seu endereço"
            placeholderTextColor="#aab4bc"
            value={address}
            onChangeText={setAddress}
            autoCapitalize="words"
          />
        </View>

        {/* Message */}
        <View style={[styles.inputWrapper, styles.textAreaWrapper]}>
          <MaterialCommunityIcons name="pencil-outline" size={20} color="#9ab0b8" style={[styles.inputIcon, styles.textAreaIcon]} />
          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder={`Conte um pouco sobre você e por que\ndeseja adotar o ${pet.name}...`}
            placeholderTextColor="#aab4bc"
            value={message}
            onChangeText={setMessage}
            multiline
            numberOfLines={4}
            textAlignVertical="top"
          />
        </View>
      </View>

      {/* Submit button */}
      <TouchableOpacity style={styles.submitButton} onPress={handleSubmit} activeOpacity={0.85}>
        <Ionicons name="send" size={20} color="#ffffff" />
        <Text style={styles.submitButtonText}>Enviar Solicitação</Text>
      </TouchableOpacity>

      <View style={styles.bottomSpacing} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f4f6',
  },
  content: {
    padding: 20,
  },
  headerSection: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
    gap: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  iconCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#0d5f6e',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTexts: {
    flex: 1,
  },
  formTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: '#1a2e35',
    marginBottom: 4,
  },
  formSubtitle: {
    fontSize: 13,
    color: '#6b7f86',
    lineHeight: 19,
  },
  fieldsContainer: {
    gap: 12,
    marginBottom: 20,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e2eaed',
    paddingHorizontal: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 3,
    elevation: 1,
  },
  textAreaWrapper: {
    alignItems: 'flex-start',
    paddingVertical: 12,
  },
  inputIcon: {
    marginRight: 10,
  },
  textAreaIcon: {
    marginTop: 2,
  },
  input: {
    flex: 1,
    paddingVertical: 14,
    fontSize: 15,
    color: '#1a2e35',
  },
  textArea: {
    height: 100,
    paddingVertical: 0,
  },
  submitButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#0d5f6e',
    borderRadius: 14,
    paddingVertical: 16,
    gap: 10,
    shadowColor: '#0d5f6e',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  submitButtonText: {
    fontSize: 17,
    fontWeight: '700',
    color: '#ffffff',
    letterSpacing: 0.3,
  },
  bottomSpacing: {
    height: 20,
  },
});
