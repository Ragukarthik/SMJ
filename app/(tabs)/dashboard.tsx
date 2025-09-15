import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  Dimensions,
  TouchableOpacity,
  RefreshControl,
  Alert,
} from 'react-native';
import { TrendingUp, RefreshCw, LogOut } from 'lucide-react-native';
import { router } from 'expo-router';

const { width } = Dimensions.get('window');

interface RateCardProps {
  title: string;
  rate: string;
  icon: string;
  color: string;
  gradient: string[];
}

function RateCard({ title, rate, icon, color, gradient }: RateCardProps) {
  return (
    <View style={[styles.card, { borderLeftColor: color }]}>
      <View style={styles.cardHeader}>
        <Text style={styles.cardIcon}>{icon}</Text>
        <Text style={styles.cardTitle}>{title}</Text>
      </View>
      <View style={styles.cardContent}>
        <Text style={styles.rateLabel}>Current Rate</Text>
        <Text style={[styles.rateValue, { color }]}>₹{rate}</Text>
        <Text style={styles.rateUnit}>per gram</Text>
      </View>
      <View style={styles.cardFooter}>
        <View style={styles.trendContainer}>
          <TrendingUp size={16} color="#4CAF50" />
          <Text style={styles.trendText}>Market Open</Text>
        </View>
      </View>
    </View>
  );
}

export default function DashboardScreen() {
  const [refreshing, setRefreshing] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());

  const goldRate = "10,220.00";
  const silverRate = "143.00";

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    // Simulate API call
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  };

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: () => {
            router.push('/');
          },
        },
      ]
    );
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-IN', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <ScrollView 
      style={styles.container}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <Image
            source={require('../../assets/images/icon_copy.png')}
            style={styles.headerLogo}
            resizeMode="contain"
          />
          <View style={styles.headerText}>
            <Text style={styles.appTitle}>SMJ</Text>
          </View>
          <TouchableOpacity onPress={handleLogout} style={styles.logoutButton}>
            <LogOut size={24} color="#D4AF37" />
          </TouchableOpacity>
        </View>
        <View style={styles.timeContainer}>
          <Text style={styles.currentTime}>{formatTime(currentTime)}</Text>
          <Text style={styles.currentDate}>{formatDate(currentTime)}</Text>
        </View>
      </View>

      {/* Welcome Section */}
      <View style={styles.welcomeSection}>
        <Text style={styles.welcomeTitle}>Today's Rates</Text>
        <Text style={styles.welcomeSubtitle}>Live precious metal rates</Text>
      </View>

      {/* Rate Cards */}
      <View style={styles.cardsContainer}>
        <RateCard
          title="Gold"
          rate={goldRate}
          icon="🥇"
          color="#D4AF37"
          gradient={['#FFD700', '#D4AF37']}
        />
        
        <RateCard
          title="Silver"
          rate={silverRate}
          icon="🥈"
          color="#C0C0C0"
          gradient={['#E8E8E8', '#C0C0C0']}
        />
      </View>

      {/* Market Status */}
      <View style={styles.marketStatus}>
        <View style={styles.statusHeader}>
          <Text style={styles.statusTitle}>Market Status</Text>
          <TouchableOpacity onPress={onRefresh} disabled={refreshing}>
            <RefreshCw 
              size={20} 
              color="#D4AF37" 
              style={refreshing ? styles.spinning : {}} 
            />
          </TouchableOpacity>
        </View>
        <View style={styles.statusContent}>
          <View style={styles.statusItem}>
            <View style={[styles.statusDot, { backgroundColor: '#4CAF50' }]} />
            <Text style={styles.statusText}>Market Open</Text>
          </View>
          <Text style={styles.lastUpdated}>
            Last updated: {formatTime(currentTime)}
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  header: {
    backgroundColor: '#fff',
    paddingTop: 50,
    paddingHorizontal: 20,
    paddingBottom: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  headerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  headerLogo: {
    width: 50,
    height: 50,
    marginRight: 15,
  },
  headerText: {
    flex: 1,
  },
  logoutButton: {
    padding: 8,
  },
  appTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#D4AF37',
  },
  timeContainer: {
    alignItems: 'center',
  },
  currentTime: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  currentDate: {
    fontSize: 14,
    color: '#666',
    marginTop: 2,
  },
  welcomeSection: {
    paddingHorizontal: 20,
    paddingVertical: 25,
    alignItems: 'center',
  },
  welcomeTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  welcomeSubtitle: {
    fontSize: 16,
    color: '#666',
  },
  cardsContainer: {
    paddingHorizontal: 20,
    gap: 15,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    borderLeftWidth: 4,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
    marginBottom: 5,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  cardIcon: {
    fontSize: 24,
    marginRight: 10,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  cardContent: {
    alignItems: 'center',
    marginBottom: 15,
  },
  rateLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
  },
  rateValue: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 2,
  },
  rateUnit: {
    fontSize: 14,
    color: '#666',
  },
  cardFooter: {
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
    paddingTop: 15,
  },
  trendContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  trendText: {
    fontSize: 14,
    color: '#4CAF50',
    marginLeft: 5,
    fontWeight: '500',
  },
  marketStatus: {
    marginHorizontal: 20,
    marginTop: 20,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  statusHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  statusTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  spinning: {
    // Add rotation animation if needed
  },
  statusContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statusItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 8,
  },
  statusText: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
  },
  lastUpdated: {
    fontSize: 12,
    color: '#666',
  },
});