import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as WebBrowser from 'expo-web-browser';
import * as Google from 'expo-auth-session/providers/google';
import {
  GoogleAuthProvider,
  createUserWithEmailAndPassword,
  sendEmailVerification,
  signInAnonymously,
  signInWithCredential,
  signInWithEmailAndPassword,
  signInWithPopup,
} from 'firebase/auth';
import {
  FIREBASE_AUTH,
  GOOGLE_AUTH_CONFIG,
  isFirebaseConfigured,
} from '../../FirebaseConfig';
import { formatAuthError } from '../utils/authErrors';

WebBrowser.maybeCompleteAuthSession();

type AuthAction = () => Promise<void>;

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isRegisterMode, setIsRegisterMode] = useState(false);
  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const hasNativeGoogleClient = Boolean(
    GOOGLE_AUTH_CONFIG.webClientId ||
      GOOGLE_AUTH_CONFIG.androidClientId ||
      GOOGLE_AUTH_CONFIG.iosClientId
  );

  // Hook expo-auth-session hanya dipakai di mobile jika Client ID sudah diisi.
  const [, googleResponse, promptGoogleAsync] = Google.useIdTokenAuthRequest({
    clientId: GOOGLE_AUTH_CONFIG.webClientId || 'placeholder-client-id',
    androidClientId: GOOGLE_AUTH_CONFIG.androidClientId || undefined,
    iosClientId: GOOGLE_AUTH_CONFIG.iosClientId || undefined,
  });

  const showNotice = (title: string, message: string) => {
    setStatusMessage(message);
    if (Platform.OS !== 'web') {
      Alert.alert(title, message);
    }
  };

  const runAuthAction = async (action: AuthAction) => {
    if (!isFirebaseConfigured) {
      showNotice(
        'Konfigurasi Belum Diisi',
        'Silakan isi firebaseConfig di file FirebaseConfig.ts dengan data dari Firebase Console terlebih dahulu.'
      );
      return;
    }

    setStatusMessage(null);
    setLoading(true);
    try {
      await action();
    } catch (error) {
      showNotice('Autentikasi Gagal', formatAuthError(error));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (googleResponse?.type === 'success') {
      const idToken = googleResponse.params?.id_token;
      if (idToken) {
        const credential = GoogleAuthProvider.credential(idToken);
        void runAuthAction(async () => {
          await signInWithCredential(FIREBASE_AUTH, credential);
        });
      }
    }
  }, [googleResponse]);

  const handleEmailAuth = () => {
    const trimmedEmail = email.trim();
    if (!trimmedEmail || !password) {
      showNotice('Input Belum Lengkap', 'Email dan password wajib diisi.');
      return;
    }

    if (isRegisterMode) {
      void runAuthAction(async () => {
        const credential = await createUserWithEmailAndPassword(
          FIREBASE_AUTH,
          trimmedEmail,
          password
        );
        try {
          await sendEmailVerification(credential.user);
          showNotice(
            'Registrasi Berhasil',
            'Akun berhasil dibuat! Email verifikasi telah dikirim ke alamat email Anda.'
          );
        } catch {
          showNotice('Registrasi Berhasil', 'Akun berhasil dibuat dan Anda sudah login.');
        }
      });
    } else {
      void runAuthAction(async () => {
        await signInWithEmailAndPassword(FIREBASE_AUTH, trimmedEmail, password);
      });
    }
  };

  const handleGoogleSignIn = () => {
    if (Platform.OS === 'web') {
      void runAuthAction(async () => {
        const provider = new GoogleAuthProvider();
        await signInWithPopup(FIREBASE_AUTH, provider);
      });
      return;
    }

    if (!hasNativeGoogleClient) {
      showNotice(
        'Google Client ID Kosong',
        'Untuk Login Google di Android/iOS, isi GOOGLE_AUTH_CONFIG di FirebaseConfig.ts. Atau coba di Expo Web / gunakan tombol Masuk sebagai Tamu.'
      );
      return;
    }

    void promptGoogleAsync();
  };

  const handleAnonymousSignIn = () => {
    void runAuthAction(async () => {
      await signInAnonymously(FIREBASE_AUTH);
    });
  };

  return (
    <KeyboardAvoidingView
      style={styles.screen}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.headerSection}>
          <View style={styles.logoBadge}>
            <Ionicons name="flame" size={38} color="#FFFFFF" />
          </View>
          <Text style={styles.appTitle}>TheFirebaseApp</Text>
          <Text style={styles.appSubtitle}>
            {isRegisterMode
              ? 'Buat akun baru untuk mulai menggunakan aplikasi'
              : 'Masuk dengan akun Firebase Anda'}
          </Text>
        </View>

        {!isFirebaseConfigured && (
          <View style={styles.warningBanner}>
            <Ionicons name="warning-outline" size={20} color="#92400E" />
            <Text style={styles.warningText}>
              Lengkapi <Text style={styles.boldText}>firebaseConfig</Text> di{' '}
              <Text style={styles.boldText}>FirebaseConfig.ts</Text> sebelum mencoba login.
            </Text>
          </View>
        )}

        <View style={styles.card}>
          <View style={styles.modeSwitch}>
            <TouchableOpacity
              style={[styles.modeTab, !isRegisterMode && styles.modeTabActive]}
              onPress={() => {
                setIsRegisterMode(false);
                setStatusMessage(null);
              }}
            >
              <Text
                style={[styles.modeTabText, !isRegisterMode && styles.modeTabTextActive]}
              >
                Login
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.modeTab, isRegisterMode && styles.modeTabActive]}
              onPress={() => {
                setIsRegisterMode(true);
                setStatusMessage(null);
              }}
            >
              <Text
                style={[styles.modeTabText, isRegisterMode && styles.modeTabTextActive]}
              >
                Register
              </Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.label}>Email</Text>
          <View style={styles.inputWrapper}>
            <Ionicons name="mail-outline" size={20} color="#64748B" style={styles.inputIcon} />
            <TextInput
              value={email}
              style={styles.input}
              placeholder="nama@email.com"
              placeholderTextColor="#94A3B8"
              autoCapitalize="none"
              keyboardType="email-address"
              onChangeText={setEmail}
            />
          </View>

          <Text style={styles.label}>Password</Text>
          <View style={styles.inputWrapper}>
            <Ionicons
              name="lock-closed-outline"
              size={20}
              color="#64748B"
              style={styles.inputIcon}
            />
            <TextInput
              value={password}
              style={styles.input}
              placeholder="Minimal 6 karakter"
              placeholderTextColor="#94A3B8"
              autoCapitalize="none"
              secureTextEntry={!showPassword}
              onChangeText={setPassword}
            />
            <TouchableOpacity
              onPress={() => setShowPassword((prev) => !prev)}
              style={styles.eyeButton}
            >
              <Ionicons
                name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                size={20}
                color="#64748B"
              />
            </TouchableOpacity>
          </View>

          {statusMessage && (
            <View style={styles.statusBox}>
              <Ionicons name="information-circle-outline" size={18} color="#B91C1C" />
              <Text style={styles.statusText}>{statusMessage}</Text>
            </View>
          )}

          {loading ? (
            <ActivityIndicator size="large" color="#4F46E5" style={styles.loader} />
          ) : (
            <>
              <TouchableOpacity
                style={styles.primaryButton}
                onPress={handleEmailAuth}
                activeOpacity={0.85}
              >
                <Ionicons
                  name={isRegisterMode ? 'person-add-outline' : 'log-in-outline'}
                  size={20}
                  color="#FFFFFF"
                />
                <Text style={styles.primaryButtonText}>
                  {isRegisterMode ? 'Buat Akun' : 'Masuk'}
                </Text>
              </TouchableOpacity>

              <View style={styles.dividerRow}>
                <View style={styles.dividerLine} />
                <Text style={styles.dividerText}>atau masuk dengan</Text>
                <View style={styles.dividerLine} />
              </View>

              <TouchableOpacity
                style={styles.googleButton}
                onPress={handleGoogleSignIn}
                activeOpacity={0.85}
              >
                <Ionicons name="logo-google" size={20} color="#DB4437" />
                <Text style={styles.googleButtonText}>Lanjutkan dengan Google</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.guestButton}
                onPress={handleAnonymousSignIn}
                activeOpacity={0.85}
              >
                <Ionicons name="person-outline" size={20} color="#4F46E5" />
                <Text style={styles.guestButtonText}>Masuk sebagai Tamu (Anonymous)</Text>
              </TouchableOpacity>
            </>
          )}
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default Login;

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#EEF2FF',
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 20,
    paddingVertical: 32,
  },
  headerSection: {
    alignItems: 'center',
    marginBottom: 24,
  },
  logoBadge: {
    width: 72,
    height: 72,
    borderRadius: 22,
    backgroundColor: '#4F46E5',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
    shadowColor: '#4F46E5',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.28,
    shadowRadius: 12,
    elevation: 6,
  },
  appTitle: {
    fontSize: 26,
    fontWeight: '700',
    color: '#1E293B',
  },
  appSubtitle: {
    fontSize: 14,
    color: '#64748B',
    textAlign: 'center',
    marginTop: 4,
  },
  warningBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#FEF3C7',
    borderColor: '#F59E0B',
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
    marginBottom: 16,
  },
  warningText: {
    flex: 1,
    fontSize: 13,
    color: '#92400E',
  },
  boldText: {
    fontWeight: '700',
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
  modeSwitch: {
    flexDirection: 'row',
    backgroundColor: '#F1F5F9',
    borderRadius: 12,
    padding: 4,
    marginBottom: 18,
  },
  modeTab: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 9,
    alignItems: 'center',
  },
  modeTabActive: {
    backgroundColor: '#FFFFFF',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
    elevation: 2,
  },
  modeTabText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#64748B',
  },
  modeTabTextActive: {
    color: '#4F46E5',
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: '#334155',
    marginBottom: 6,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 12,
    paddingHorizontal: 12,
    marginBottom: 14,
    height: 50,
  },
  inputIcon: {
    marginRight: 8,
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: '#0F172A',
  },
  eyeButton: {
    padding: 4,
  },
  statusBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#FEF2F2',
    borderRadius: 10,
    padding: 10,
    marginBottom: 12,
  },
  statusText: {
    flex: 1,
    fontSize: 13,
    color: '#B91C1C',
  },
  loader: {
    marginVertical: 20,
  },
  primaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: '#4F46E5',
    borderRadius: 12,
    height: 50,
    marginTop: 4,
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 18,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#E2E8F0',
  },
  dividerText: {
    marginHorizontal: 10,
    fontSize: 12,
    color: '#94A3B8',
  },
  googleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 12,
    height: 48,
    marginBottom: 10,
  },
  googleButtonText: {
    color: '#1E293B',
    fontSize: 15,
    fontWeight: '600',
  },
  guestButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    backgroundColor: '#EEF2FF',
    borderRadius: 12,
    height: 48,
  },
  guestButtonText: {
    color: '#4F46E5',
    fontSize: 15,
    fontWeight: '600',
  },
});
