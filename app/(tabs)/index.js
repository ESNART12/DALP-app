import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  ScrollView, 
  StyleSheet, 
  Animated, 
  Dimensions,
  RefreshControl,
  StatusBar
} from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialIcons, FontAwesome5, Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

export default function Dashboard() {
  const router = useRouter();
  const [refreshing, setRefreshing] = useState(false);
  const [fadeAnim] = useState(new Animated.Value(0));
  const [slideAnim] = useState(new Animated.Value(50));

  // Simulate data fetching
  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    // Simulate API call
    setTimeout(() => setRefreshing(false), 2000);
  }, []);

  const stats = [
    { 
      title: 'Total Applications', 
      value: 5, 
      change: '+2', 
      color: ['#667eea', '#764ba2'],
      icon: <MaterialIcons name="description" size={25} color="#fff" /> 
    },
    { 
      title: 'Pending Tasks', 
      value: 4, 
      change: '-1', 
      color: ['#f093fb', '#f5576c'],
      icon: <MaterialIcons name="pending-actions" size={25} color="#fff" /> 
    },
    { 
      title: 'In Progress', 
      value: 5, 
      change: '+3', 
      color: ['#4facfe', '#00f2fe'],
      icon: <MaterialIcons name="autorenew" size={25} color="#fff" /> 
    },
    { 
      title: 'Accepted', 
      value: 3, 
      change: '+1', 
      color: ['#43e97b', '#38f9d7'],
      icon: <MaterialIcons name="check-circle" size={25} color="#fff" /> 
    },
  ];

  const quickActions = [
    { 
      title: 'New Application', 
      route: '/(tabs)/applications', 
      icon: <Ionicons name="add-circle" size={26} color="#fff" />,
      color: '#4e73df'
    },
    { 
      title: 'Upload Document', 
      route: '/(tabs)/documents', 
      icon: <MaterialIcons name="cloud-upload" size={26} color="#fff" />,
      color: '#1cc88a'
    },
    { 
      title: 'Book Counselling', 
      route: '/(tabs)/counselling', 
      icon: <MaterialIcons name="event-available" size={26} color="#fff" />,
      color: '#f6c23e'
    },
  ];

  const pages = [
    { 
      title: 'My Applications', 
      route: '/(tabs)/applications', 
      icon: <FontAwesome5 name="file-alt" size={22} color="#4e73df" />,
      description: 'Manage your applications'
    },
    { 
      title: 'Messages', 
      route: '/(tabs)/messages', 
      icon: <MaterialIcons name="message" size={22} color="#4e73df" />,
      description: 'Check your messages',
      badge: 3
    },
    { 
      title: 'Document Upload', 
      route: '/(tabs)/documents', 
      icon: <MaterialIcons name="cloud-upload" size={22} color="#4e73df" />,
      description: 'Upload required documents'
    },
    { 
      title: 'University Recommendations', 
      route: '/(tabs)/recommendations', 
      icon: <MaterialIcons name="school" size={22} color="#4e73df" />,
      description: 'Get personalized recommendations'
    },
    { 
      title: 'Support & Help', 
      route: '/(tabs)/support', 
      icon: <MaterialIcons name="help-outline" size={22} color="#4e73df" />,
      description: 'Get assistance'
    },
  ];

  const StatCard = ({ item, index }) => (
    <Animated.View 
      style={[
        styles.cardWrapper,
        {
          opacity: fadeAnim,
          transform: [{ translateY: slideAnim }]
        }
      ]}
    >
      <LinearGradient
        colors={item.color}
        style={styles.statCard}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <View style={styles.cardHeader}>
          {item.icon}
          <Text style={styles.changeText}>{item.change}</Text>
        </View>
        <Text style={styles.cardValue}>{item.value}</Text>
        <Text style={styles.cardTitle}>{item.title}</Text>
      </LinearGradient>
    </Animated.View>
  );

  const LinkCard = ({ item, index }) => (
    <Animated.View
      style={{
        opacity: fadeAnim,
        transform: [{ translateX: slideAnim }],
      }}
    >
      <TouchableOpacity
        style={styles.linkCard}
        onPress={() => router.push(item.route)}
        activeOpacity={0.7}
      >
        <View style={styles.linkContent}>
          <View style={styles.iconContainer}>
            {item.icon}
          </View>
          <View style={styles.textContainer}>
            <Text style={styles.linkText}>{item.title}</Text>
            <Text style={styles.linkDescription}>{item.description}</Text>
          </View>
          {item.badge && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{item.badge}</Text>
            </View>
          )}
          <MaterialIcons name="chevron-right" size={24} color="#ccc" />
        </View>
      </TouchableOpacity>
    </Animated.View>
  );

  return (
    <ScrollView 
      style={styles.container}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
      showsVerticalScrollIndicator={false}
    >
      <StatusBar barStyle="dark-content" backgroundColor="#f8f9fa" />
      
      {/* Header Section with DALP Logo on LEFT and Profile on RIGHT */}
      <View style={styles.header}>
        <View style={styles.logoContainer}>
          <Text style={styles.logoText}>DALP</Text>
          <Text style={styles.logoSubtext}>Education Beyond Boarders</Text>
        </View>
        <TouchableOpacity 
          style={styles.profileButton}
          onPress={() => router.push('/(tabs)/profile')}
        >
          <Ionicons name="person-circle" size={40} color="#4e73df" />
        </TouchableOpacity>
      </View>

      {/* Welcome Section */}
      <View style={styles.welcomeSection}>
        <Text style={styles.greeting}>Hello, Alex! 👋</Text>
        <Text style={styles.subGreeting}>Welcome to your dashboard</Text>
      </View>

      {/* Stats Grid - Smaller Cards */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Application Overview</Text>
        <View style={styles.statsContainer}>
          {stats.map((item, index) => (
            <StatCard key={index} item={item} index={index} />
          ))}
        </View>
      </View>

      {/* Quick Actions */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.actionsContainer}>
          {quickActions.map((action, index) => (
            <TouchableOpacity
              key={index}
              style={[styles.actionButton, { backgroundColor: action.color }]}
              onPress={() => router.push(action.route)}
              activeOpacity={0.8}
            >
              {action.icon}
              <Text style={styles.actionText}>{action.title}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Navigation Links */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Education Beyond Boarders</Text>
        <View style={styles.linksContainer}>
          {pages.map((page, index) => (
            <LinkCard key={index} item={page} index={index} />
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
    paddingHorizontal: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingVertical: 20,
    paddingHorizontal: 5,
    marginTop: 1,
  },
  logoContainer: {
    alignItems: 'flex-start',
  },
  logoText: {
    fontSize: 25,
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
  welcomeSection: {
    marginBottom: 20,
    paddingHorizontal: 5,
  },
  greeting: {
    fontSize: 28,
    fontWeight: '700',
    color: '#2d3748',
    marginBottom: 5,
  },
  subGreeting: {
    fontSize: 16,
    color: '#718096',
  },
  section: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#2d3748',
    marginBottom: 15,
    marginLeft: 5,
  },
  statsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  cardWrapper: {
    width: (width - 50) / 2,
    marginBottom: 12, // Reduced margin
  },
  statCard: {
    borderRadius: 12, // Slightly smaller radius
    padding: 16, // Reduced padding
    minHeight: 100, // Reduced height
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8, // Smaller shadow
    elevation: 3, // Reduced elevation
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8, // Reduced spacing
  },
  changeText: {
    color: '#fff',
    fontSize: 10, // Smaller font
    fontWeight: '600',
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 6, // Reduced padding
    paddingVertical: 2,
    borderRadius: 8,
  },
  cardValue: {
    fontSize: 24, // Smaller font size
    fontWeight: 'bold',
    color: '#fff',
    marginTop: 4, // Reduced margin
  },
  cardTitle: {
    fontSize: 12, // Smaller font size
    color: 'rgba(255,255,255,0.9)',
    marginTop: 4, // Reduced margin
  },
  actionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  actionButton: {
    flex: 0.31,
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16, // Slightly reduced padding
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  actionText: {
    color: '#fff',
    fontSize: 12, // Slightly smaller
    fontWeight: '600',
    marginTop: 6, // Reduced margin
    textAlign: 'center',
  },
  linksContainer: {
    backgroundColor: '#fff',
    borderRadius: 16,
    paddingHorizontal: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 3,
    overflow: 'hidden',
  },
  linkCard: {
    paddingVertical: 16, // Slightly reduced
    paddingHorizontal: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f3f4',
  },
  linkContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: '#f0f7ff',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  textContainer: {
    flex: 1,
  },
  linkText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2d3748',
    marginBottom: 2,
  },
  linkDescription: {
    fontSize: 12,
    color: '#718096',
  },
  badge: {
    backgroundColor: '#e53e3e',
    borderRadius: 10,
    minWidth: 18, // Slightly smaller
    height: 18, // Slightly smaller
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  badgeText: {
    color: '#fff',
    fontSize: 10, // Smaller font
    fontWeight: 'bold',
  },
});