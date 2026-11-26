/**
 * Menerjemahkan kode error Firebase Auth ke pesan yang mudah dipahami pengguna.
 */
export function formatAuthError(error: unknown): string {
  const err = error as { code?: string; message?: string };
  const code = err?.code ?? '';

  const messages: Record<string, string> = {
    'auth/invalid-email': 'Format email tidak valid.',
    'auth/user-not-found': 'Akun dengan email ini belum terdaftar.',
    'auth/wrong-password': 'Password yang dimasukkan salah.',
    'auth/invalid-credential': 'Email atau password salah.',
    'auth/email-already-in-use': 'Email ini sudah terdaftar. Silakan login.',
    'auth/weak-password': 'Password terlalu lemah (minimal 6 karakter).',
    'auth/too-many-requests': 'Terlalu banyak percobaan. Coba lagi beberapa saat.',
    'auth/network-request-failed': 'Koneksi internet bermasalah. Periksa jaringan Anda.',
    'auth/operation-not-allowed':
      'Metode login ini belum diaktifkan di Firebase Console (Authentication -> Sign-in method).',
    'auth/configuration-not-found':
      'Firebase Authentication belum diaktifkan di Firebase Console. Buka menu Authentication -> klik Get started -> aktifkan Email/Password dan Anonymous.',
    'auth/popup-closed-by-user': 'Login Google dibatalkan.',
    'auth/api-key-not-valid':
      'API Key Firebase belum diisi atau tidak valid. Periksa file FirebaseConfig.ts.',
  };

  if (code && messages[code]) {
    return messages[code];
  }
  return err?.message || 'Terjadi kesalahan yang tidak diketahui.';
}
