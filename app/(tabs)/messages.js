import React, { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, Modal, StyleSheet, Button } from 'react-native';

export default function Messages() {
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);

  // Sample messages
  const messages = [
    { id: '1', sender: 'Admissions', title: 'Application Update', body: 'Your application has been reviewed.' },
    { id: '2', sender: 'Support', title: 'Password Reset', body: 'Click here to reset your password.' },
    { id: '3', sender: 'University', title: 'Interview Invitation', body: 'You are invited for an online interview.' },
  ];

  const openMessage = (message) => {
    setSelectedMessage(message);
    setModalVisible(true);
  };

  const closeModal = () => {
    setSelectedMessage(null);
    setModalVisible(false);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Messages</Text>

      <FlatList
        data={messages}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.messageCard} onPress={() => openMessage(item)}>
            <Text style={styles.sender}>{item.sender}</Text>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.snippet}>{item.body.substring(0, 40)}...</Text>
          </TouchableOpacity>
        )}
      />

      {/* Message Modal */}
      <Modal
        visible={modalVisible}
        animationType="slide"
        onRequestClose={closeModal}
        transparent={true}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            {selectedMessage && (
              <>
                <Text style={styles.modalSender}>{selectedMessage.sender}</Text>
                <Text style={styles.modalTitle}>{selectedMessage.title}</Text>
                <Text style={styles.modalBody}>{selectedMessage.body}</Text>
                <Button title="Close" onPress={closeModal} />
              </>
            )}
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f0f2f5' },
  header: { fontSize: 28, fontWeight: 'bold', marginBottom: 20 },

  messageCard: { backgroundColor: '#fff', padding: 15, borderRadius: 10, marginBottom: 12, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 5, elevation: 2 },
  sender: { fontWeight: 'bold', fontSize: 16, marginBottom: 5 },
  title: { fontSize: 14, color: '#555' },
  snippet: { fontSize: 12, color: '#888', marginTop: 5 },

  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' },
  modalContent: { width: '85%', backgroundColor: '#fff', padding: 20, borderRadius: 12 },
  modalSender: { fontSize: 16, fontWeight: 'bold', marginBottom: 10 },
  modalTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 10 },
  modalBody: { fontSize: 14, marginBottom: 20 },
});
