import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  TextInput,
  Modal,
  FlatList,
  Image,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
} from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialIcons, FontAwesome5, Ionicons, Feather } from '@expo/vector-icons';

// Separate CreateApplicationForm component
const CreateApplicationForm = ({ visible, onClose, onSubmit }) => {
  const [formData, setFormData] = useState({
    applicationType: 'school',
    programDegree: '',
    schoolUniversity: '',
    applicationTitle: '',
    appliedDate: '',
    location: '',
    description: '',
  });

  const updateFormData = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = () => {
    onSubmit(formData);
    setFormData({
      applicationType: 'school',
      programDegree: '',
      schoolUniversity: '',
      applicationTitle: '',
      appliedDate: '',
      location: '',
      description: '',
    });
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={false}
      onRequestClose={onClose}
    >
      <KeyboardAvoidingView 
        style={styles.modalContainer}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <StatusBar barStyle="dark-content" backgroundColor="#fff" />
        
        {/* Header with Back Button */}
        <View style={styles.modalHeader}>
          <TouchableOpacity 
            style={styles.backButton}
            onPress={onClose}
          >
            <Ionicons name="arrow-back" size={24} color="#111827" />
          </TouchableOpacity>
          <View style={styles.headerTitleContainer}>
            <Text style={styles.modalTitle}>Application Details</Text>
            <Text style={styles.modalSubtitle}>
              Fill in the information about your school or scholarship application
            </Text>
          </View>
        </View>

        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <ScrollView 
            style={styles.form} 
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            {/* Application Type Section */}
            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>Application Type *</Text>
              </View>
              <View style={styles.typeButtons}>
                <TouchableOpacity 
                  style={[
                    styles.typeButton,
                    formData.applicationType === 'school' && styles.typeButtonActive
                  ]}
                  onPress={() => updateFormData('applicationType', 'school')}
                >
                  <Text style={[
                    styles.typeButtonText,
                    formData.applicationType === 'school' && styles.typeButtonTextActive
                  ]}>
                    School Application
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity 
                  style={[
                    styles.typeButton,
                    formData.applicationType === 'scholarship' && styles.typeButtonActive
                  ]}
                  onPress={() => updateFormData('applicationType', 'scholarship')}
                >
                  <Text style={[
                    styles.typeButtonText,
                    formData.applicationType === 'scholarship' && styles.typeButtonTextActive
                  ]}>
                    Scholarship
                  </Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Program and School Information */}
            <View style={styles.section}>
              <View style={styles.formGroup}>
                <Text style={styles.label}>Program/Degree *</Text>
                <TextInput
                  style={styles.input}
                  placeholder="e.g., Bachelor of Science in Computer Science"
                  value={formData.programDegree}
                  onChangeText={(text) => updateFormData('programDegree', text)}
                  placeholderTextColor="#9ca3af"
                  returnKeyType="next"
                />
              </View>

              <View style={styles.formGroup}>
                <Text style={styles.label}>School/University *</Text>
                <TextInput
                  style={styles.input}
                  placeholder="e.g., Stanford University"
                  value={formData.schoolUniversity}
                  onChangeText={(text) => updateFormData('schoolUniversity', text)}
                  placeholderTextColor="#9ca3af"
                  returnKeyType="next"
                />
              </View>
            </View>

            {/* Divider */}
            <View style={styles.divider} />

            {/* Application Title */}
            <View style={styles.section}>
              <View style={styles.formGroup}>
                <Text style={styles.label}>Application Title *</Text>
                <TextInput
                  style={styles.input}
                  placeholder="e.g., Stanford CS Bachelor's Program"
                  value={formData.applicationTitle}
                  onChangeText={(text) => updateFormData('applicationTitle', text)}
                  placeholderTextColor="#9ca3af"
                  returnKeyType="next"
                />
              </View>
            </View>

            {/* Divider */}
            <View style={styles.divider} />

            {/* Applied Date */}
            <View style={styles.section}>
              <View style={styles.formGroup}>
                <Text style={styles.label}>Applied Date *</Text>
                <TextInput
                  style={styles.input}
                  placeholder="25/11/2025"
                  value={formData.appliedDate}
                  onChangeText={(text) => updateFormData('appliedDate', text)}
                  placeholderTextColor="#9ca3af"
                  returnKeyType="next"
                />
              </View>
            </View>

            {/* Divider */}
            <View style={styles.divider} />

            {/* Location and Description */}
            <View style={styles.section}>
              <View style={styles.formGroup}>
                <Text style={styles.label}>Location</Text>
                <TextInput
                  style={styles.input}
                  placeholder="e.g., Stanford, CA"
                  value={formData.location}
                  onChangeText={(text) => updateFormData('location', text)}
                  placeholderTextColor="#9ca3af"
                  returnKeyType="next"
                />
              </View>

              <View style={styles.formGroup}>
                <Text style={styles.label}>Description</Text>
                <TextInput
                  style={[styles.input, styles.textArea]}
                  placeholder="Add notes about requirements, essays needed, or application progress..."
                  value={formData.description}
                  onChangeText={(text) => updateFormData('description', text)}
                  multiline
                  numberOfLines={4}
                  textAlignVertical="top"
                  placeholderTextColor="#9ca3af"
                  returnKeyType="done"
                />
              </View>
            </View>

            {/* Action Buttons */}
            <View style={styles.actionButtons}>
              <TouchableOpacity 
                style={styles.createButton}
                onPress={handleSubmit}
              >
                <Text style={styles.createButtonText}>Create Application</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={styles.cancelButton}
                onPress={onClose}
              >
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
            </View>

            {/* Footer */}
            <View style={styles.footer}>
              <Text style={styles.footerText}>
                Copyright © Dalp 2025 • Terms • Privacy
              </Text>
            </View>
          </ScrollView>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    </Modal>
  );
};

export default function Applications() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('all');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showBrowseModal, setShowBrowseModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Stats data
  const stats = [
    { count: '5', label: 'Total Applications', sublabel: 'All time', color: '#4e73df' },
    { count: '2', label: 'Pending', sublabel: 'Awaiting response', color: '#f6c23e' },
    { count: '3', label: 'In Progress', sublabel: 'Under review', color: '#36b9cc' },
    { count: '4', label: 'Accepted', sublabel: 'Successful applications', color: '#1cc88a' },
  ];

  // Applications data
  const applications = [
    {
      id: '1',
      title: 'Bachelor of Science in Computer Science',
      institution: 'Stanford University',
      type: 'School',
      status: 'in-progress',
      description: 'Competitive CS program with focus on AI and Machine Learning',
      deadline: '2024-03-15',
    },
    {
      id: '2',
      title: 'Gates Millennium Scholars Program',
      institution: 'Gates Foundation',
      type: 'Scholarship',
      status: 'pending',
      description: 'Full-ride scholarship for outstanding students',
      deadline: '2024-04-01',
    },
    {
      id: '3',
      title: 'Bachelor of Engineering',
      institution: 'Massachusetts Institute of Technology',
      type: 'School',
      status: 'accepted',
      description: 'Engineering program with research opportunities',
      deadline: '2024-02-28',
    },
  ];

  // Universities data for browsing
  const universities = [
    {
      id: '1',
      name: 'Stanford University',
      location: 'Stanford, CA',
      programs: ['Computer Science', 'Engineering', 'Business'],
      image: 'https://images.unsplash.com/photo-1541336032412-2048a678540d?w=150',
    },
    {
      id: '2',
      name: 'MIT',
      location: 'Cambridge, MA',
      programs: ['Engineering', 'Computer Science', 'Physics'],
      image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=150',
    },
    {
      id: '3',
      name: 'Harvard University',
      location: 'Cambridge, MA',
      programs: ['Law', 'Medicine', 'Business'],
      image: 'https://images.unsplash.com/photo-1562774053-701939374585?w=150',
    },
  ];

  const handleCreateApplication = (formData) => {
    console.log('Creating application:', formData);
    setShowCreateModal(false);
    // Here you would typically add the new application to your state or send to backend
  };

  const filteredApplications = applications.filter(app => {
    if (activeTab === 'all') return true;
    return app.status === activeTab;
  });

  const filteredUniversities = universities.filter(uni =>
    uni.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    uni.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return '#f6c23e';
      case 'in-progress': return '#36b9cc';
      case 'accepted': return '#1cc88a';
      default: return '#858796';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'pending': return 'Pending';
      case 'in-progress': return 'In Progress';
      case 'accepted': return 'Accepted';
      default: return 'Unknown';
    }
  };

  const ApplicationCard = ({ application }) => (
    <TouchableOpacity style={styles.applicationCard}>
      <View style={styles.applicationHeader}>
        <View style={styles.applicationInfo}>
          <Text style={styles.applicationTitle}>{application.title}</Text>
          <Text style={styles.applicationInstitution}>{application.institution}</Text>
          <Text style={styles.applicationType}>{application.type}</Text>
        </View>
        <View style={[styles.statusBadge, { backgroundColor: getStatusColor(application.status) }]}>
          <Text style={styles.statusText}>{getStatusText(application.status)}</Text>
        </View>
      </View>
      <Text style={styles.applicationDescription}>{application.description}</Text>
      <View style={styles.applicationFooter}>
        <Text style={styles.deadlineText}>Deadline: {application.deadline}</Text>
        <TouchableOpacity style={styles.viewDetailsButton}>
          <Text style={styles.viewDetailsText}>View Details</Text>
          <Feather name="chevron-right" size={16} color="#4e73df" />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );

  const UniversityCard = ({ university }) => (
    <TouchableOpacity style={styles.universityCard}>
      <Image source={{ uri: university.image }} style={styles.universityImage} />
      <View style={styles.universityInfo}>
        <Text style={styles.universityName}>{university.name}</Text>
        <Text style={styles.universityLocation}>{university.location}</Text>
        <View style={styles.programsContainer}>
          {university.programs.slice(0, 2).map((program, index) => (
            <View key={index} style={styles.programTag}>
              <Text style={styles.programText}>{program}</Text>
            </View>
          ))}
          {university.programs.length > 2 && (
            <Text style={styles.morePrograms}>+{university.programs.length - 2} more</Text>
          )}
        </View>
      </View>
      <TouchableOpacity style={styles.applyButton}>
        <Text style={styles.applyButtonText}>Apply</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#f8f9fa" />
      
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Applications</Text>
          <Text style={styles.headerSubtitle}>Track and manage your school and scholarship applications</Text>
        </View>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Stats Section */}
        <View style={styles.statsSection}>
          <Text style={styles.sectionTitle}>Overview</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.statsScroll}>
            {stats.map((stat, index) => (
              <View key={index} style={[styles.statCard, { borderLeftColor: stat.color }]}>
                <Text style={styles.statCount}>{stat.count}</Text>
                <Text style={styles.statLabel}>{stat.label}</Text>
                <Text style={styles.statSublabel}>{stat.sublabel}</Text>
              </View>
            ))}
          </ScrollView>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionButtonsContainer}>
          <TouchableOpacity 
            style={styles.primaryButton}
            onPress={() => setShowCreateModal(true)}
          >
            <Ionicons name="add-circle" size={20} color="#fff" />
            <Text style={styles.primaryButtonText}>Create Application</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.secondaryButton}
            onPress={() => setShowBrowseModal(true)}
          >
            <FontAwesome5 name="search" size={16} color="#4e73df" />
            <Text style={styles.secondaryButtonText}>Browse Universities</Text>
          </TouchableOpacity>
        </View>

        {/* Applications Section */}
        <View style={styles.applicationsSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>All Applications</Text>
            <View style={styles.tabContainer}>
              {['all', 'pending', 'in-progress', 'accepted'].map((tab) => (
                <TouchableOpacity
                  key={tab}
                  style={[styles.tab, activeTab === tab && styles.activeTab]}
                  onPress={() => setActiveTab(tab)}
                >
                  <Text style={[styles.tabText, activeTab === tab && styles.activeTabText]}>
                    {tab === 'all' ? 'All' : getStatusText(tab)}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {filteredApplications.length === 0 ? (
            <View style={styles.emptyState}>
              <MaterialIcons name="description" size={64} color="#ddd" />
              <Text style={styles.emptyStateText}>No applications found</Text>
              <Text style={styles.emptyStateSubtext}>
                {activeTab === 'all' 
                  ? 'Start by creating your first application'
                  : `No ${getStatusText(activeTab).toLowerCase()} applications`
                }
              </Text>
            </View>
          ) : (
            filteredApplications.map((application) => (
              <ApplicationCard key={application.id} application={application} />
            ))
          )}
        </View>
      </ScrollView>

      {/* Create Application Modal */}
      <CreateApplicationForm 
        visible={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        onSubmit={handleCreateApplication}
      />

      {/* Browse Universities Modal */}
      <Modal
        visible={showBrowseModal}
        animationType="slide"
        transparent={false}
        onRequestClose={() => setShowBrowseModal(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <TouchableOpacity 
              style={styles.backButton}
              onPress={() => setShowBrowseModal(false)}
            >
              <Ionicons name="arrow-back" size={24} color="#111827" />
            </TouchableOpacity>
            <View style={styles.headerTitleContainer}>
              <Text style={styles.modalTitle}>Browse Universities</Text>
            </View>
          </View>

          <View style={styles.searchContainer}>
            <Feather name="search" size={20} color="#666" />
            <TextInput
              style={styles.searchInput}
              placeholder="Search universities..."
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>

          <FlatList
            data={filteredUniversities}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => <UniversityCard university={item} />}
            showsVerticalScrollIndicator={false}
            style={styles.universitiesList}
          />
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 20,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e3e6f0',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#2d3748',
    marginBottom: 5,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#718096',
  },
  content: {
    flex: 1,
  },
  statsSection: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#2d3748',
    marginBottom: 15,
  },
  statsScroll: {
    flexDirection: 'row',
  },
  statCard: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    marginRight: 15,
    minWidth: 140,
    borderLeftWidth: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  statCount: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#2d3748',
    marginBottom: 5,
  },
  statLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2d3748',
    marginBottom: 2,
  },
  statSublabel: {
    fontSize: 12,
    color: '#718096',
  },
  actionButtonsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 20,
    gap: 10,
  },
  primaryButton: {
    flex: 2,
    flexDirection: 'row',
    backgroundColor: '#4e73df',
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  primaryButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  secondaryButton: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: '#fff',
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderWidth: 1,
    borderColor: '#4e73df',
  },
  secondaryButtonText: {
    color: '#4e73df',
    fontSize: 14,
    fontWeight: '600',
  },
  applicationsSection: {
    padding: 20,
  },
  sectionHeader: {
    marginBottom: 20,
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#f1f3f4',
    borderRadius: 8,
    padding: 4,
    marginTop: 10,
  },
  tab: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 6,
    alignItems: 'center',
  },
  activeTab: {
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  tabText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#718096',
  },
  activeTabText: {
    color: '#4e73df',
    fontWeight: '600',
  },
  applicationCard: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  applicationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  applicationInfo: {
    flex: 1,
  },
  applicationTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2d3748',
    marginBottom: 4,
  },
  applicationInstitution: {
    fontSize: 16,
    color: '#4e73df',
    marginBottom: 4,
  },
  applicationType: {
    fontSize: 12,
    color: '#718096',
    backgroundColor: '#f8f9fa',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
    alignSelf: 'flex-start',
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  statusText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  applicationDescription: {
    fontSize: 14,
    color: '#718096',
    lineHeight: 20,
    marginBottom: 15,
  },
  applicationFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  deadlineText: {
    fontSize: 12,
    color: '#718096',
  },
  viewDetailsButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  viewDetailsText: {
    color: '#4e73df',
    fontSize: 14,
    fontWeight: '600',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyStateText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#718096',
    marginTop: 16,
    marginBottom: 8,
  },
  emptyStateSubtext: {
    fontSize: 14,
    color: '#a0aec0',
    textAlign: 'center',
  },
  // Modal Styles
  modalContainer: {
    flex: 1,
    backgroundColor: '#fff',
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingTop: 60,
    paddingHorizontal: 24,
    paddingBottom: 24,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  backButton: {
    padding: 8,
    marginRight: 12,
    marginTop: 4,
  },
  headerTitleContainer: {
    flex: 1,
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 8,
  },
  modalSubtitle: {
    fontSize: 16,
    color: '#6b7280',
    lineHeight: 22,
  },
  form: {
    flex: 1,
    paddingHorizontal: 24,
  },
  section: {
    marginVertical: 20,
  },
  sectionHeader: {
    marginBottom: 16,
  },
  typeButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  typeButton: {
    flex: 1,
    backgroundColor: '#f9fafb',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#d1d5db',
    alignItems: 'center',
  },
  typeButtonActive: {
    backgroundColor: '#4f46e5',
    borderColor: '#4f46e5',
  },
  typeButtonText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#6b7280',
  },
  typeButtonTextActive: {
    color: '#fff',
  },
  formGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#f9fafb',
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 8,
    padding: 16,
    fontSize: 16,
    color: '#111827',
  },
  textArea: {
    height: 120,
    textAlignVertical: 'top',
  },
  divider: {
    height: 1,
    backgroundColor: '#e5e7eb',
    marginVertical: 8,
  },
  actionButtons: {
    marginTop: 32,
    marginBottom: 24,
    gap: 12,
  },
  createButton: {
    backgroundColor: '#4f46e5',
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  createButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  cancelButton: {
    backgroundColor: '#fff',
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#d1d5db',
  },
  cancelButtonText: {
    color: '#6b7280',
    fontSize: 16,
    fontWeight: '500',
  },
  footer: {
    paddingVertical: 32,
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
    marginTop: 20,
  },
  footerText: {
    fontSize: 14,
    color: '#9ca3af',
    textAlign: 'center',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
    margin: 20,
    paddingHorizontal: 15,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e3e6f0',
  },
  searchInput: {
    flex: 1,
    paddingVertical: 15,
    paddingHorizontal: 10,
    fontSize: 16,
  },
  universitiesList: {
    paddingHorizontal: 20,
  },
  universityCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  universityImage: {
    width: 60,
    height: 60,
    borderRadius: 8,
    marginRight: 15,
  },
  universityInfo: {
    flex: 1,
  },
  universityName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2d3748',
    marginBottom: 4,
  },
  universityLocation: {
    fontSize: 14,
    color: '#718096',
    marginBottom: 8,
  },
  programsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 6,
  },
  programTag: {
    backgroundColor: '#f0f7ff',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  programText: {
    fontSize: 10,
    color: '#4e73df',
    fontWeight: '500',
  },
  morePrograms: {
    fontSize: 10,
    color: '#718096',
  },
  applyButton: {
    backgroundColor: '#4e73df',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 6,
  },
  applyButtonText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
});