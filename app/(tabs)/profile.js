import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  StatusBar,
  Modal,
  TextInput,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons, MaterialIcons, FontAwesome, Feather } from '@expo/vector-icons';

export default function Profile() {
  const router = useRouter();
  const [activeSection, setActiveSection] = useState('personal');
  const [showAccountMenu, setShowAccountMenu] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showAddKinModal, setShowAddKinModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  const [userData, setUserData] = useState({
    name: 'Alex Johnson',
    email: 'alex.johnson@email.com',
    status: 'Active',
    memberSince: '15/01/2024',
    lastActivity: '20/03/2024',
    activeTickets: 2,
    personalInfo: {
      firstName: 'Sarah',
      lastName: 'Johnson',
      phone: '+1 (555) 123-4567',
      dateOfBirth: '15/05/1990',
      gender: 'Female',
      nationality: 'American',
    },
    address: {
      street: '123 Main Street, Apt 4B',
      city: 'New York',
      state: 'NY',
      zipCode: '10001',
      country: 'United States',
    },
    emergencyContact: {
      name: 'John Johnson',
      phone: '+1 (555) 987-6543',
      relationship: 'Father'
    },
    additionalNotes: 'Preferred communication via email. Available for calls between 9 AM - 5 PM EST.'
  });

  const [nextOfKin, setNextOfKin] = useState([
    {
      id: 1,
      name: 'John Johnson',
      relationship: 'Spouse',
      phone: '+1 (555) 987-6543',
      email: 'john.johnson@email.com',
      address: '123 Main Street, Apt 4B, New York, NY 10001',
      isPrimary: true
    },
    {
      id: 2,
      name: 'Mary Johnson',
      relationship: 'Mother',
      phone: '+1 (555) 456-7890',
      email: 'mary.johnson@email.com',
      address: '456 Oak Avenue, Boston, MA 02101',
      isPrimary: false
    }
  ]);

  const [newKin, setNewKin] = useState({
    name: '',
    relationship: '',
    phone: '',
    email: '',
    address: ''
  });

  const [editData, setEditData] = useState(userData);

  const menuItems = [
    { title: 'My Account', icon: 'person-outline' },
    { title: 'Profile', icon: 'person' },
    { title: 'Settings', icon: 'settings' },
    { title: 'Sign out', icon: 'logout', color: '#e53e3e' },
  ];

  const profileSections = [
    { id: 'personal', title: 'Personal', icon: 'person' },
    { id: 'next-of-kin', title: 'Next of Kin', icon: 'people' },
    { id: 'work', title: 'Work', icon: 'business' },
    { id: 'uploads', title: 'Uploads', icon: 'cloud-upload' },
    { id: 'tickets', title: 'Tickets', icon: 'confirmation-number' },
    { id: 'login', title: 'Login', icon: 'security' },
  ];

  const handleEditPress = () => {
    setEditData(userData);
    setIsEditing(true);
  };

  const handleSave = () => {
    setUserData(editData);
    setIsEditing(false);
    setShowEditModal(false);
  };

  const handleCancel = () => {
    setEditData(userData);
    setIsEditing(false);
    setShowEditModal(false);
  };

  const handleAddKin = () => {
    if (newKin.name && newKin.relationship && newKin.phone) {
      const kinToAdd = {
        id: Date.now(),
        ...newKin,
        isPrimary: false
      };
      setNextOfKin([...nextOfKin, kinToAdd]);
      setNewKin({ name: '', relationship: '', phone: '', email: '', address: '' });
      setShowAddKinModal(false);
    }
  };

  const handleSetPrimary = (id) => {
    const updatedKin = nextOfKin.map(kin => ({
      ...kin,
      isPrimary: kin.id === id
    }));
    setNextOfKin(updatedKin);
  };

  const AccountMenu = () => (
    <Modal
      visible={showAccountMenu}
      transparent={true}
      animationType="fade"
      onRequestClose={() => setShowAccountMenu(false)}
    >
      <TouchableOpacity 
        style={styles.menuOverlay}
        activeOpacity={1}
        onPress={() => setShowAccountMenu(false)}
      >
        <View style={styles.menuContainer}>
          <View style={styles.menuHeader}>
            <View style={styles.menuAvatar}>
              <Text style={styles.menuAvatarText}>
                {userData.personalInfo.firstName[0]}{userData.personalInfo.lastName[0]}
              </Text>
            </View>
            <Text style={styles.menuName}>{userData.name}</Text>
          </View>
          <View style={styles.menuItems}>
            {menuItems.map((item, index) => (
              <TouchableOpacity
                key={index}
                style={styles.menuItem}
                onPress={() => {
                  setShowAccountMenu(false);
                  if (item.title === 'Profile') {
                    setActiveSection('personal');
                  }
                }}
              >
                <Ionicons 
                  name={item.icon} 
                  size={20} 
                  color={item.color || '#718096'} 
                />
                <Text style={[styles.menuItemText, item.color && { color: item.color }]}>
                  {item.title}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </TouchableOpacity>
    </Modal>
  );

  const EditProfileModal = () => (
    <Modal
      visible={showEditModal}
      animationType="slide"
      presentationStyle="pageSheet"
    >
      <View style={styles.modalContainer}>
        <View style={styles.modalHeader}>
          <TouchableOpacity onPress={handleCancel}>
            <Ionicons name="close" size={24} color="#000" />
          </TouchableOpacity>
          <Text style={styles.modalTitle}>Edit Profile</Text>
          <TouchableOpacity onPress={handleSave}>
            <Text style={styles.saveButton}>Save</Text>
          </TouchableOpacity>
        </View>
        <ScrollView style={styles.editForm}>
          <View style={styles.editSection}>
            <Text style={styles.editSectionTitle}>Personal Information</Text>
            
            <View style={styles.editRow}>
              <View style={styles.editInputContainer}>
                <Text style={styles.editLabel}>First Name</Text>
                <TextInput
                  style={styles.textInput}
                  value={editData.personalInfo.firstName}
                  onChangeText={(text) => setEditData({
                    ...editData,
                    personalInfo: { ...editData.personalInfo, firstName: text }
                  })}
                />
              </View>
              <View style={styles.editInputContainer}>
                <Text style={styles.editLabel}>Last Name</Text>
                <TextInput
                  style={styles.textInput}
                  value={editData.personalInfo.lastName}
                  onChangeText={(text) => setEditData({
                    ...editData,
                    personalInfo: { ...editData.personalInfo, lastName: text }
                  })}
                />
              </View>
            </View>

            <View style={styles.editInputContainer}>
              <Text style={styles.editLabel}>Email Address</Text>
              <TextInput
                style={styles.textInput}
                value={editData.email}
                onChangeText={(text) => setEditData({ ...editData, email: text })}
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>

            <View style={styles.editInputContainer}>
              <Text style={styles.editLabel}>Phone Number</Text>
              <TextInput
                style={styles.textInput}
                value={editData.personalInfo.phone}
                onChangeText={(text) => setEditData({
                  ...editData,
                  personalInfo: { ...editData.personalInfo, phone: text }
                })}
                keyboardType="phone-pad"
              />
            </View>

            <View style={styles.editRow}>
              <View style={styles.editInputContainer}>
                <Text style={styles.editLabel}>Date of Birth</Text>
                <TextInput
                  style={styles.textInput}
                  value={editData.personalInfo.dateOfBirth}
                  onChangeText={(text) => setEditData({
                    ...editData,
                    personalInfo: { ...editData.personalInfo, dateOfBirth: text }
                  })}
                  placeholder="DD/MM/YYYY"
                />
              </View>
              <View style={styles.editInputContainer}>
                <Text style={styles.editLabel}>Gender</Text>
                <TextInput
                  style={styles.textInput}
                  value={editData.personalInfo.gender}
                  onChangeText={(text) => setEditData({
                    ...editData,
                    personalInfo: { ...editData.personalInfo, gender: text }
                  })}
                />
              </View>
            </View>

            <View style={styles.editInputContainer}>
              <Text style={styles.editLabel}>Nationality</Text>
              <TextInput
                style={styles.textInput}
                value={editData.personalInfo.nationality}
                onChangeText={(text) => setEditData({
                  ...editData,
                  personalInfo: { ...editData.personalInfo, nationality: text }
                })}
              />
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.editSection}>
            <Text style={styles.editSectionTitle}>Address Information</Text>
            
            <View style={styles.editInputContainer}>
              <Text style={styles.editLabel}>Street Address</Text>
              <TextInput
                style={styles.textInput}
                value={editData.address.street}
                onChangeText={(text) => setEditData({
                  ...editData,
                  address: { ...editData.address, street: text }
                })}
              />
            </View>

            <View style={styles.editRow}>
              <View style={styles.editInputContainer}>
                <Text style={styles.editLabel}>City</Text>
                <TextInput
                  style={styles.textInput}
                  value={editData.address.city}
                  onChangeText={(text) => setEditData({
                    ...editData,
                    address: { ...editData.address, city: text }
                  })}
                />
              </View>
              <View style={styles.editInputContainer}>
                <Text style={styles.editLabel}>State/Province</Text>
                <TextInput
                  style={styles.textInput}
                  value={editData.address.state}
                  onChangeText={(text) => setEditData({
                    ...editData,
                    address: { ...editData.address, state: text }
                  })}
                />
              </View>
            </View>

            <View style={styles.editRow}>
              <View style={styles.editInputContainer}>
                <Text style={styles.editLabel}>ZIP/Postal Code</Text>
                <TextInput
                  style={styles.textInput}
                  value={editData.address.zipCode}
                  onChangeText={(text) => setEditData({
                    ...editData,
                    address: { ...editData.address, zipCode: text }
                  })}
                />
              </View>
              <View style={styles.editInputContainer}>
                <Text style={styles.editLabel}>Country</Text>
                <TextInput
                  style={styles.textInput}
                  value={editData.address.country}
                  onChangeText={(text) => setEditData({
                    ...editData,
                    address: { ...editData.address, country: text }
                  })}
                />
              </View>
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.editSection}>
            <Text style={styles.editSectionTitle}>Emergency Contact</Text>
            
            <View style={styles.editInputContainer}>
              <Text style={styles.editLabel}>Full Name</Text>
              <TextInput
                style={styles.textInput}
                value={editData.emergencyContact.name}
                onChangeText={(text) => setEditData({
                  ...editData,
                  emergencyContact: { ...editData.emergencyContact, name: text }
                })}
              />
            </View>

            <View style={styles.editRow}>
              <View style={styles.editInputContainer}>
                <Text style={styles.editLabel}>Relationship</Text>
                <TextInput
                  style={styles.textInput}
                  value={editData.emergencyContact.relationship}
                  onChangeText={(text) => setEditData({
                    ...editData,
                    emergencyContact: { ...editData.emergencyContact, relationship: text }
                  })}
                />
              </View>
              <View style={styles.editInputContainer}>
                <Text style={styles.editLabel}>Phone Number</Text>
                <TextInput
                  style={styles.textInput}
                  value={editData.emergencyContact.phone}
                  onChangeText={(text) => setEditData({
                    ...editData,
                    emergencyContact: { ...editData.emergencyContact, phone: text }
                  })}
                  keyboardType="phone-pad"
                />
              </View>
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.editSection}>
            <Text style={styles.editSectionTitle}>Additional Notes</Text>
            <TextInput
              style={[styles.textInput, styles.textArea]}
              value={editData.additionalNotes}
              onChangeText={(text) => setEditData({ ...editData, additionalNotes: text })}
              multiline
              numberOfLines={4}
              textAlignVertical="top"
            />
          </View>
        </ScrollView>
      </View>
    </Modal>
  );

  const AddKinModal = () => (
    <Modal
      visible={showAddKinModal}
      animationType="slide"
      presentationStyle="pageSheet"
    >
      <View style={styles.modalContainer}>
        <View style={styles.modalHeader}>
          <TouchableOpacity onPress={() => setShowAddKinModal(false)}>
            <Ionicons name="close" size={24} color="#000" />
          </TouchableOpacity>
          <Text style={styles.modalTitle}>Add Next of Kin</Text>
          <TouchableOpacity onPress={handleAddKin}>
            <Text style={styles.saveButton}>Add</Text>
          </TouchableOpacity>
        </View>
        <ScrollView style={styles.editForm}>
          <View style={styles.editSection}>
            <Text style={styles.editSectionTitle}>Next of Kin Information</Text>
            
            <View style={styles.editInputContainer}>
              <Text style={styles.editLabel}>Full Name</Text>
              <TextInput
                style={styles.textInput}
                value={newKin.name}
                onChangeText={(text) => setNewKin({...newKin, name: text})}
                placeholder="Enter full name"
              />
            </View>

            <View style={styles.editInputContainer}>
              <Text style={styles.editLabel}>Relationship</Text>
              <TextInput
                style={styles.textInput}
                value={newKin.relationship}
                onChangeText={(text) => setNewKin({...newKin, relationship: text})}
                placeholder="e.g., Spouse, Parent, Sibling"
              />
            </View>

            <View style={styles.editInputContainer}>
              <Text style={styles.editLabel}>Phone Number</Text>
              <TextInput
                style={styles.textInput}
                value={newKin.phone}
                onChangeText={(text) => setNewKin({...newKin, phone: text})}
                placeholder="+1 (555) 123-4567"
                keyboardType="phone-pad"
              />
            </View>

            <View style={styles.editInputContainer}>
              <Text style={styles.editLabel}>Email Address</Text>
              <TextInput
                style={styles.textInput}
                value={newKin.email}
                onChangeText={(text) => setNewKin({...newKin, email: text})}
                placeholder="email@example.com"
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>

            <View style={styles.editInputContainer}>
              <Text style={styles.editLabel}>Address</Text>
              <TextInput
                style={[styles.textInput, styles.textArea]}
                value={newKin.address}
                onChangeText={(text) => setNewKin({...newKin, address: text})}
                placeholder="Full address"
                multiline
                numberOfLines={3}
                textAlignVertical="top"
              />
            </View>
          </View>
        </ScrollView>
      </View>
    </Modal>
  );

  const renderPersonalSection = () => (
    <View style={styles.sectionContent}>
      <View style={styles.sectionHeader}>
        <View>
          <Text style={styles.sectionTitle}>Personal Information</Text>
          <Text style={styles.sectionSubtitle}>Basic personal details and contact information</Text>
        </View>
        <TouchableOpacity 
          style={styles.editProfileButton}
          onPress={() => setShowEditModal(true)}
        >
          <Feather name="edit-2" size={16} color="#4e73df" />
          <Text style={styles.editProfileButtonText}>Edit</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.divider} />

      {/* User Header in Personal Section */}
      <View style={styles.userHeader}>
        <Text style={styles.userNameLarge}>{userData.name}</Text>
        <Text style={styles.userEmailLarge}>{userData.email}</Text>
      </View>

      <View style={styles.divider} />

      {/* Personal Information Grid */}
      <View style={styles.infoGrid}>
        <View style={styles.infoRow}>
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>First Name</Text>
            <Text style={styles.infoValue}>{userData.personalInfo.firstName}</Text>
          </View>
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>Last Name</Text>
            <Text style={styles.infoValue}>{userData.personalInfo.lastName}</Text>
          </View>
        </View>

        <View style={styles.infoRow}>
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>Email Address</Text>
            <Text style={styles.infoValue}>{userData.email}</Text>
          </View>
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>Phone Number</Text>
            <Text style={styles.infoValue}>{userData.personalInfo.phone}</Text>
          </View>
        </View>

        <View style={styles.infoRow}>
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>Date of Birth</Text>
            <Text style={styles.infoValue}>{userData.personalInfo.dateOfBirth}</Text>
          </View>
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>Gender</Text>
            <Text style={styles.infoValue}>{userData.personalInfo.gender}</Text>
          </View>
        </View>

        <View style={styles.infoItem}>
          <Text style={styles.infoLabel}>Nationality</Text>
          <Text style={styles.infoValue}>{userData.personalInfo.nationality}</Text>
        </View>
      </View>

      <View style={styles.divider} />

      {/* Address Information */}
      <View style={styles.infoSection}>
        <Text style={styles.sectionLabel}>Address Information</Text>
        
        <View style={styles.infoItem}>
          <Text style={styles.infoLabel}>Street Address</Text>
          <Text style={styles.infoValue}>{userData.address.street}</Text>
        </View>

        <View style={styles.infoRow}>
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>City</Text>
            <Text style={styles.infoValue}>{userData.address.city}</Text>
          </View>
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>State/Province</Text>
            <Text style={styles.infoValue}>{userData.address.state}</Text>
          </View>
        </View>

        <View style={styles.infoRow}>
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>ZIP/Postal Code</Text>
            <Text style={styles.infoValue}>{userData.address.zipCode}</Text>
          </View>
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>Country</Text>
            <Text style={styles.infoValue}>{userData.address.country}</Text>
          </View>
        </View>
      </View>

      <View style={styles.divider} />

      {/* Emergency Contact */}
      <View style={styles.infoSection}>
        <Text style={styles.sectionLabel}>Emergency Contact</Text>
        
        <View style={styles.infoItem}>
          <Text style={styles.infoLabel}>Full Name</Text>
          <Text style={styles.infoValue}>{userData.emergencyContact.name}</Text>
        </View>

        <View style={styles.infoRow}>
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>Relationship</Text>
            <Text style={styles.infoValue}>{userData.emergencyContact.relationship}</Text>
          </View>
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>Phone Number</Text>
            <Text style={styles.infoValue}>{userData.emergencyContact.phone}</Text>
          </View>
        </View>
      </View>

      <View style={styles.divider} />

      {/* Additional Notes */}
      <View style={styles.infoSection}>
        <Text style={styles.sectionLabel}>Additional Notes</Text>
        <View style={styles.notesContainer}>
          <Text style={styles.notesText}>{userData.additionalNotes}</Text>
        </View>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>Copyright © Dalp 2025 • Terms • Privacy</Text>
      </View>
    </View>
  );

  const renderNextOfKinSection = () => (
    <View style={styles.sectionContent}>
      <View style={styles.sectionHeader}>
        <View>
          <Text style={styles.sectionTitle}>Next of Kin Information</Text>
          <Text style={styles.sectionSubtitle}>Emergency contacts and family members</Text>
        </View>
        <TouchableOpacity 
          style={styles.addButton}
          onPress={() => setShowAddKinModal(true)}
        >
          <Ionicons name="add" size={20} color="#fff" />
          <Text style={styles.addButtonText}>Add Next of Kin</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.kinList}>
        {nextOfKin.map((kin) => (
          <View key={kin.id} style={styles.kinCard}>
            <View style={styles.kinHeader}>
              <View style={styles.kinInfo}>
                <Text style={styles.kinName}>{kin.name}</Text>
                <View style={styles.kinRelationshipRow}>
                  {kin.isPrimary && (
                    <View style={styles.primaryBadge}>
                      <Text style={styles.primaryBadgeText}>Primary</Text>
                    </View>
                  )}
                  <Text style={styles.kinRelationship}>{kin.relationship}</Text>
                </View>
              </View>
              {!kin.isPrimary && (
                <TouchableOpacity 
                  style={styles.setPrimaryButton}
                  onPress={() => handleSetPrimary(kin.id)}
                >
                  <Text style={styles.setPrimaryButtonText}>Set Primary</Text>
                </TouchableOpacity>
              )}
            </View>

            <View style={styles.kinDetails}>
              <View style={styles.kinDetailRow}>
                <Ionicons name="call-outline" size={16} color="#718096" />
                <Text style={styles.kinDetailText}>{kin.phone}</Text>
              </View>
              
              <View style={styles.kinDetailRow}>
                <Ionicons name="mail-outline" size={16} color="#718096" />
                <Text style={styles.kinDetailText}>{kin.email}</Text>
              </View>
              
              <View style={styles.kinDetailRow}>
                <Ionicons name="location-outline" size={16} color="#718096" />
                <Text style={styles.kinDetailText} numberOfLines={1}>
                  {kin.address}
                </Text>
              </View>
            </View>
          </View>
        ))}
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>Copyright © Dalp 2025 • Terms • Privacy</Text>
      </View>
    </View>
  );

  const renderWorkSection = () => (
    <View style={styles.sectionContent}>
      <Text style={styles.sectionSubtitle}>Work and professional information</Text>
      <View style={styles.placeholderSection}>
        <Ionicons name="business" size={64} color="#ddd" />
        <Text style={styles.placeholderText}>Work Information</Text>
        <Text style={styles.placeholderSubtext}>
          Employment details and professional information will be displayed here
        </Text>
      </View>
    </View>
  );

  const renderUploadsSection = () => (
    <View style={styles.sectionContent}>
      <Text style={styles.sectionSubtitle}>Documents and file uploads</Text>
      <View style={styles.placeholderSection}>
        <Ionicons name="cloud-upload" size={64} color="#ddd" />
        <Text style={styles.placeholderText}>Uploads</Text>
        <Text style={styles.placeholderSubtext}>
          Your uploaded documents and files will be displayed here
        </Text>
      </View>
    </View>
  );

  const renderTicketsSection = () => (
    <View style={styles.sectionContent}>
      <Text style={styles.sectionSubtitle}>Support tickets and requests</Text>
      <View style={styles.placeholderSection}>
        <Ionicons name="confirmation-number" size={64} color="#ddd" />
        <Text style={styles.placeholderText}>Tickets</Text>
        <Text style={styles.placeholderSubtext}>
          Your support tickets and requests will be displayed here
        </Text>
      </View>
    </View>
  );

  const renderLoginSection = () => (
    <View style={styles.sectionContent}>
      <Text style={styles.sectionSubtitle}>Login and security settings</Text>
      <View style={styles.placeholderSection}>
        <Ionicons name="security" size={64} color="#ddd" />
        <Text style={styles.placeholderText}>Login & Security</Text>
        <Text style={styles.placeholderSubtext}>
          Password and security settings will be displayed here
        </Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.logoContainer}>
          <Text style={styles.logoText}>DALP</Text>
          <Text style={styles.logoSubtext}>Electric Integrated Electric</Text>
        </View>
        <TouchableOpacity 
          style={styles.profileButton}
          onPress={() => setShowAccountMenu(true)}
        >
          <Ionicons name="person-circle" size={40} color="#4e73df" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Profile Header */}
        <View style={styles.profileHeader}>
          <View style={styles.avatarContainer}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>
                {userData.personalInfo.firstName[0]}{userData.personalInfo.lastName[0]}
              </Text>
            </View>
            <View style={styles.statusBadge}>
              <Text style={styles.statusText}>{userData.status}</Text>
            </View>
          </View>
          <View style={styles.profileInfo}>
            <Text style={styles.userName}>{userData.name}</Text>
            <Text style={styles.userEmail}>{userData.email}</Text>
          </View>
        </View>

        {/* Stats */}
        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{userData.activeTickets}</Text>
            <Text style={styles.statLabel}>Active Tickets</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{userData.memberSince}</Text>
            <Text style={styles.statLabel}>Member Since</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{userData.lastActivity}</Text>
            <Text style={styles.statLabel}>Last Activity</Text>
          </View>
        </View>

        {/* Navigation Tabs */}
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          style={styles.tabsContainer}
        >
          {profileSections.map((section) => (
            <TouchableOpacity
              key={section.id}
              style={[
                styles.tab,
                activeSection === section.id && styles.activeTab
              ]}
              onPress={() => setActiveSection(section.id)}
            >
              <Ionicons 
                name={section.icon} 
                size={20} 
                color={activeSection === section.id ? '#4e73df' : '#718096'} 
              />
              <Text style={[
                styles.tabText,
                activeSection === section.id && styles.activeTabText
              ]}>
                {section.title}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Content Section */}
        <View style={styles.contentSection}>
          {activeSection === 'personal' && renderPersonalSection()}
          {activeSection === 'next-of-kin' && renderNextOfKinSection()}
          {activeSection === 'work' && renderWorkSection()}
          {activeSection === 'uploads' && renderUploadsSection()}
          {activeSection === 'tickets' && renderTicketsSection()}
          {activeSection === 'login' && renderLoginSection()}
        </View>
      </ScrollView>

      {/* Account Menu Modal */}
      <AccountMenu />

      {/* Edit Profile Modal */}
      <EditProfileModal />

      {/* Add Next of Kin Modal */}
      <AddKinModal />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingVertical: 20,
    paddingHorizontal: 20,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e3e6f0',
  },
  logoContainer: {
    alignItems: 'flex-start',
  },
  logoText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#4e73df',
    marginBottom: 2,
  },
  logoSubtext: {
    fontSize: 10,
    color: '#718096',
    textAlign: 'left',
  },
  profileButton: {
    padding: 5,
  },
  content: {
    flex: 1,
  },
  profileHeader: {
    backgroundColor: '#fff',
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#e3e6f0',
  },
  avatarContainer: {
    position: 'relative',
    marginRight: 15,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#4e73df',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
  },
  statusBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: '#1cc88a',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
  },
  statusText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: '600',
  },
  profileInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 24,
    fontWeight: '700',
    color: '#2d3748',
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 16,
    color: '#718096',
    marginBottom: 12,
  },
  statsContainer: {
    backgroundColor: '#fff',
    flexDirection: 'row',
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e3e6f0',
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2d3748',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#718096',
  },
  statDivider: {
    width: 1,
    backgroundColor: '#e3e6f0',
  },
  tabsContainer: {
    backgroundColor: '#fff',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#e3e6f0',
  },
  tab: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 10,
    borderRadius: 20,
    backgroundColor: '#f8f9fa',
  },
  activeTab: {
    backgroundColor: '#4e73df',
  },
  tabText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#718096',
    marginLeft: 6,
  },
  activeTabText: {
    color: '#fff',
  },
  contentSection: {
    padding: 20,
  },
  sectionContent: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#2d3748',
    marginBottom: 4,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: '#718096',
  },
  editProfileButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e3e6f0',
  },
  editProfileButtonText: {
    color: '#4e73df',
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 6,
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#4e73df',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
  },
  addButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 6,
  },
  userHeader: {
    alignItems: 'center',
    marginVertical: 16,
  },
  userNameLarge: {
    fontSize: 24,
    fontWeight: '700',
    color: '#2d3748',
    marginBottom: 4,
  },
  userEmailLarge: {
    fontSize: 16,
    color: '#718096',
  },
  infoGrid: {
    marginBottom: 16,
  },
  infoSection: {
    marginBottom: 10,
  },
  sectionLabel: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2d3748',
    marginBottom: 16,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    marginBottom: 8,
  },
  infoItem: {
    minWidth: '48%',
    marginBottom: 16,
    flex: 1,
  },
  infoLabel: {
    fontSize: 12,
    color: '#718096',
    marginBottom: 4,
    fontWeight: '500',
  },
  infoValue: {
    fontSize: 16,
    color: '#2d3748',
    fontWeight: '500',
    paddingVertical: 8,
  },
  notesContainer: {
    backgroundColor: '#f8f9fa',
    padding: 12,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#4e73df',
  },
  notesText: {
    fontSize: 14,
    color: '#718096',
    lineHeight: 20,
    fontStyle: 'italic',
  },
  divider: {
    height: 1,
    backgroundColor: '#e3e6f0',
    marginVertical: 20,
  },
  kinList: {
    marginBottom: 20,
  },
  kinCard: {
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e3e6f0',
  },
  kinHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  kinInfo: {
    flex: 1,
  },
  kinName: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2d3748',
    marginBottom: 4,
  },
  kinRelationshipRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  primaryBadge: {
    backgroundColor: '#1cc88a',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 12,
    marginRight: 8,
  },
  primaryBadgeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  kinRelationship: {
    fontSize: 14,
    color: '#718096',
    fontWeight: '500',
  },
  setPrimaryButton: {
    backgroundColor: 'transparent',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#4e73df',
  },
  setPrimaryButtonText: {
    color: '#4e73df',
    fontSize: 12,
    fontWeight: '600',
  },
  kinDetails: {
    borderTopWidth: 1,
    borderTopColor: '#e3e6f0',
    paddingTop: 12,
  },
  kinDetailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  kinDetailText: {
    fontSize: 14,
    color: '#718096',
    marginLeft: 8,
    flex: 1,
  },
  footer: {
    marginTop: 30,
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: '#e3e6f0',
    alignItems: 'center',
  },
  footerText: {
    fontSize: 12,
    color: '#9ca3af',
    textAlign: 'center',
  },
  placeholderSection: {
    alignItems: 'center',
    paddingVertical: 60,
  },
  placeholderText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#718096',
    marginTop: 16,
    marginBottom: 8,
  },
  placeholderSubtext: {
    fontSize: 14,
    color: '#a0aec0',
    textAlign: 'center',
    paddingHorizontal: 20,
  },
  // Modal Styles
  modalContainer: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: 60,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e3e6f0',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2d3748',
  },
  saveButton: {
    color: '#4e73df',
    fontSize: 16,
    fontWeight: '600',
  },
  editForm: {
    flex: 1,
    padding: 20,
  },
  editSection: {
    marginBottom: 30,
  },
  editSectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#2d3748',
    marginBottom: 16,
  },
  editRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  editInputContainer: {
    flex: 1,
    marginBottom: 16,
  },
  editLabel: {
    fontSize: 14,
    color: '#718096',
    marginBottom: 8,
    fontWeight: '500',
  },
  textInput: {
    fontSize: 16,
    color: '#2d3748',
    fontWeight: '500',
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e3e6f0',
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  // Menu Styles
  menuOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-start',
    paddingTop: 60,
    alignItems: 'flex-end',
    paddingRight: 20,
  },
  menuContainer: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    width: 200,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 8,
  },
  menuHeader: {
    alignItems: 'center',
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e3e6f0',
    marginBottom: 8,
  },
  menuAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#4e73df',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  menuAvatarText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  menuName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2d3748',
  },
  menuItems: {
    paddingVertical: 8,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 8,
  },
  menuItemText: {
    fontSize: 14,
    color: '#718096',
    marginLeft: 12,
    fontWeight: '500',
  },
});