# 🐾 AdotePet

Protótipo funcional de um aplicativo de adoção de pets desenvolvido para o **Check Point 2** da disciplina de **Mobile App Development** na FIAP.

---

## 👥 Integrantes

| Nome | RM |
|------|----|
| Deryk de Souza Queiroz | RM563412 |
| Lucas Gonçalves Viana | RM563254 |
| Vinicius Paschoeto da Silva | RM563089 |

---

## 📱 Sobre o projeto

O **AdotePet** é um app que permite a usuários visualizar animais disponíveis para adoção em ONGs de proteção animal. O objetivo é consolidar conceitos fundamentais de estrutura, navegação, estado e passagem de dados no React Native.

### Funcionalidades

- Listagem de pets disponíveis para adoção
- Visualização de detalhes completos de cada pet
- Formulário de solicitação de adoção
- Navegação com reset ao finalizar o formulário

---

## 🛠 Tecnologias

- **React Native** com **Expo**
- **TypeScript**
- **React Navigation** (Stack)
- **@expo/vector-icons** (MaterialCommunityIcons, Ionicons)

---

## 📂 Estrutura do projeto

```
AdotePet/
├── App.tsx
├── app.json
├── package.json
├── tsconfig.json
├── babel.config.js
├── README.md
└── src/
    ├── components/
    │   └── PetCard.tsx         # Componente reutilizável de card
    ├── data/
    │   └── pets.json           # Dados mockados dos pets
    ├── navigation/
    │   └── AppNavigator.tsx    # Configuração do Stack Navigator
    ├── screens/
    │   ├── HomeScreen.tsx      # Tela inicial com lista de pets
    │   ├── DetailsScreen.tsx   # Tela de detalhes do pet
    │   └── FormScreen.tsx      # Formulário de adoção
    └── types/
        └── Pet.ts              # Interface TypeScript do Pet
```

---

## 🚀 Como rodar o projeto

### Pré-requisitos

- Node.js (versão 18 ou superior)
- npm ou yarn
- Expo CLI
- Expo Go instalado no celular **ou** Android Studio / Xcode configurados

### Passo a passo

**1. Clone o repositório**
```bash
git clone https://github.com/2TDSPX/cp2-adotepet-dvlcp2
cd AdotePet
```

**2. Instale as dependências**
```bash
npm install
```

**3. Inicie o projeto**
```bash
npx expo start
```

**4. Abra no dispositivo**

- **Celular físico:** Escaneie o QR Code com o app **Expo Go**
- **Android Emulator:** Pressione `a` no terminal
- **iOS Simulator:** Pressione `i` no terminal

---

## 📋 Fluxo de telas

```
HomeScreen → DetailsScreen → FormScreen → (reset) → HomeScreen
```

1. **HomeScreen:** Lista de todos os pets disponíveis. Ao tocar em um card, navega para os detalhes.
2. **DetailsScreen:** Exibe imagem grande, informações e botão "Quero Adotar!". Ao clicar, vai para o formulário.
3. **FormScreen:** Formulário com 5 campos. Ao enviar, reseta a pilha de navegação e retorna à tela inicial.

---

## 📦 Comandos para criar o projeto do zero

Caso precise recriar o projeto desde o início:

```bash
# 1. Criar projeto com template TypeScript
npx create-expo-app AdotePet --template blank-typescript

# 2. Entrar na pasta
cd AdotePet

# 3. Instalar React Navigation e dependências
npx expo install @react-navigation/native @react-navigation/native-stack
npx expo install react-native-screens react-native-safe-area-context

# 4. Instalar Expo Vector Icons (já incluso no Expo, mas para garantir)
npx expo install @expo/vector-icons

# 5. Rodar o projeto
npx expo start
```
