import React from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { FIREBASE_AUTH } from '../../FirebaseConfig';
import { InsideNavigationProp } from '../types/navigation';

interface HomeProps {
  navigation: InsideNavigationProp;
}

const Home = ({ navigation }: HomeProps) => {
  const user = FIREBASE_AUTH.currentUser;
  const providerId = user?.providerData[0]?.providerId;
  const authMethodLabel = user?.isAnonymous
    ? 'Anonymous (Tamu)'
    : providerId === 'google.com'
      ? 'Google Sign-In'
      : 'Email & Password';

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.container}>
        <View style={styles.profileCard}>
          <View style={styles.avatar}>
            <Ionicons
              name={user?.isAnonymous ? 'person-outline' : 'person-circle-outline'}
              size={48}
              color="#4F46E5"
            />
          </View>
          <Text style={styles.greeting}>Selamat Datang!</Text>
          <Text style={styles.emailText}>
            {user?.email || (user?.isAnonymous ? 'Pengguna Tamu' : 'Pengguna Firebase')}
          </Text>
          <View style={styles.badge}>
            <Ionicons name="shield-checkmark-outline" size={14} color="#4338CA" />
            <Text style={styles.badgeText}>{authMethodLabel}</Text>
          </View>
        </View>

        <View style={styles.actionsCard}>
          <Text style={styles.sectionTitle}>Menu Aplikasi</Text>

          <TouchableOpacity
            style={styles.detailButton}
            onPress={() => navigation.navigate('Details')}
            activeOpacity={0.85}
          >
            <View style={styles.buttonLeft}>
              <Ionicons name="document-text-outline" size={22} color="#FFFFFF" />
              <Text style={styles.detailButtonText}>Lihat Detail Akun</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#FFFFFF" />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.logoutButton}
            onPress={() => void FIREBASE_AUTH.signOut()}
            activeOpacity={0.85}
          >
            <Ionicons name="log-out-outline" size={22} color="#DC2626" />
            <Text style={styles.logoutButtonText}>Logout</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default Home;

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#EEF2FF',
  },
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },
  profileCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
    marginBottom: 18,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 4,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#EEF2FF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  greeting: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1E293B',
  },
  emailText: {
    fontSize: 15,
    color: '#475569',
    marginTop: 4,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#E0E7FF',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    marginTop: 12,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#4338CA',
  },
  actionsCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 4,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#64748B',
    marginBottom: 14,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  detailButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#4F46E5',
    borderRadius: 12,
    paddingHorizontal: 16,
    height: 52,
    marginBottom: 12,
  },
  buttonLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  detailButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: '#FEF2F2',
    borderWidth: 1,
    borderColor: '#FECACA',
    borderRadius: 12,
    height: 50,
  },
  logoutButtonText: {
    color: '#DC2626',
    fontSize: 16,
    fontWeight: '600',
  },
});
