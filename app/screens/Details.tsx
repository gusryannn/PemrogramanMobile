import React, { useState } from 'react';
import {
  Alert,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { sendEmailVerification } from 'firebase/auth';
import { FIREBASE_AUTH } from '../../FirebaseConfig';
import { InsideNavigationProp } from '../types/navigation';
import { formatAuthError } from '../utils/authErrors';

interface DetailsProps {
  navigation: InsideNavigationProp;
}

const Details = ({ navigation }: DetailsProps) => {
  const user = FIREBASE_AUTH.currentUser;
  const [sending, setSending] = useState(false);

  const infoItems = [
    { label: 'User ID (UID)', value: user?.uid || '-' },
    { label: 'Email', value: user?.email || 'Tidak ada (Tamu)' },
    {
      label: 'Status Verifikasi',
      value: user?.isAnonymous
        ? 'Akun Tamu'
        : user?.emailVerified
          ? 'Terverifikasi'
          : 'Belum Terverifikasi',
    },
    {
      label: 'Provider',
      value: user?.isAnonymous
        ? 'anonymous'
        : user?.providerData.map((p) => p.providerId).join(', ') || 'password',
    },
    { label: 'Dibuat Pada', value: user?.metadata.creationTime || '-' },
    { label: 'Login Terakhir', value: user?.metadata.lastSignInTime || '-' },
  ];

  const handleResendVerification = async () => {
    if (!user || user.isAnonymous) return;
    setSending(true);
    try {
      await sendEmailVerification(user);
      const msg = 'Email verifikasi telah dikirim ulang. Periksa kotak masuk atau spam Anda.';
      if (Platform.OS !== 'web') {
        Alert.alert('Berhasil', msg);
      }
    } catch (error) {
      const msg = formatAuthError(error);
      if (Platform.OS !== 'web') {
        Alert.alert('Gagal', msg);
      }
    } finally {
      setSending(false);
    }
  };

  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Ionicons name="information-circle" size={26} color="#4F46E5" />
            <Text style={styles.title}>Informasi Akun Firebase</Text>
          </View>

          {infoItems.map((item) => (
            <View key={item.label} style={styles.row}>
              <Text style={styles.rowLabel}>{item.label}</Text>
              <Text style={styles.rowValue} selectable>
                {item.value}
              </Text>
            </View>
          ))}

          {user && !user.isAnonymous && !user.emailVerified && (
            <TouchableOpacity
              style={styles.verifyButton}
              onPress={() => void handleResendVerification()}
              disabled={sending}
              activeOpacity={0.85}
            >
              <Ionicons name="mail-unread-outline" size={18} color="#4F46E5" />
              <Text style={styles.verifyButtonText}>
                {sending ? 'Mengirim...' : 'Kirim Ulang Email Verifikasi'}
              </Text>
            </TouchableOpacity>
          )}

          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
            activeOpacity={0.85}
          >
            <Ionicons name="arrow-back" size={20} color="#FFFFFF" />
            <Text style={styles.backButtonText}>Kembali ke Home</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Details;

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#EEF2FF',
  },
  container: {
    flexGrow: 1,
    padding: 20,
    justifyContent: 'center',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 4,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1E293B',
  },
  row: {
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  rowLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#64748B',
    marginBottom: 2,
  },
  rowValue: {
    fontSize: 14,
    color: '#0F172A',
    fontWeight: '500',
  },
  verifyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: '#EEF2FF',
    borderRadius: 12,
    height: 46,
    marginTop: 18,
  },
  verifyButtonText: {
    color: '#4F46E5',
    fontSize: 14,
    fontWeight: '600',
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: '#4F46E5',
    borderRadius: 12,
    height: 48,
    marginTop: 14,
  },
  backButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },
});
