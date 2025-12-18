import React, { useState } from 'react';
import { 
  StyleSheet, View, FlatList, TextInput, Text, 
  KeyboardAvoidingView, Platform 
} from 'react-native';
import { Message } from '../types';

const ChatScreen = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');

  // Fonction thématique pour générer des réponses variées
  const getBotResponse = (userInput: string): string => {
    const input = userInput.toLowerCase();
    
    if (input.includes("paris")) return "Ah, Paris ! N'oubliez pas de visiter Montmartre et de goûter aux croissants.";
    if (input.includes("plage") || input.includes("soleil")) return "Je vous conseille Bali ou les Maldives pour des plages paradisiaques.";
    if (input.includes("budget")) return "Pour un petit budget, l'Europe de l'Est ou l'Asie du Sud-Est sont d'excellentes options.";
    if (input.includes("merci")) return "Je vous en prie ! Avez-vous une autre destination en tête ?";
    
    return "Je suis votre assistant voyage. Parlez-moi d'une destination (ex: Paris, Plage, Budget) !";
  };

  const handleSend = () => {
    if (inputText.trim()) {
      const userMessage: Message = {
        id: Date.now().toString(),
        text: inputText,
        sender: 'user',
        timestamp: Date.now(),
      };
      
      setMessages(prev => [...prev, userMessage]);
      const currentInput = inputText;
      setInputText('');

      // Réponse du Chatbot thématique
      setTimeout(() => {
        const botResponse: Message = {
          id: (Date.now() + 1).toString(),
          text: getBotResponse(currentInput),
          sender: 'bot',
          timestamp: Date.now(),
        };
        setMessages((prev) => [...prev, botResponse]);
      }, 1000);
    }
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
      style={styles.container}
    >
      <FlatList
        data={messages}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={[
            styles.bubble, 
            item.sender === 'user' ? styles.rightBubble : styles.leftBubble
          ]}>
            <Text style={item.sender === 'user' ? styles.userText : styles.botText}>
              {item.text}
            </Text>
          </View>
        )}
        contentContainerStyle={styles.listContent}
      />

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          value={inputText}
          onChangeText={setInputText}
          onSubmitEditing={handleSend}
          placeholder="Parlez-moi de vos vacances..."
        />
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  listContent: { padding: 10 },
  bubble: { padding: 12, borderRadius: 20, marginVertical: 5, maxWidth: '80%' },
  leftBubble: { alignSelf: 'flex-start', backgroundColor: '#e07ca4b8', borderBottomLeftRadius: 2 },
  rightBubble: { alignSelf: 'flex-end', backgroundColor: '#683248ff', borderBottomRightRadius: 2 },
  userText: { color: '#fff' },
  botText: { color: '#000' },
  inputContainer: { padding: 10, backgroundColor: '#e07ca4b8', borderTopWidth: 1, borderTopColor: '#ddd' },
  input: { height: 40, borderRadius: 20, paddingHorizontal: 15, backgroundColor: '#f0f0f0' },
});

export default ChatScreen;