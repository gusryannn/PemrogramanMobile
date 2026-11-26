# TheFirebaseApp — Firebase Authentication (React Native / Expo)

Aplikasi React Native (Expo + TypeScript) dengan fitur **Login**, **Register**, **Google Sign-In**, **Anonymous (Tamu) Sign-In**, **Navigasi Stack**, dan **Logout** menggunakan **Firebase Authentication**.

## Fitur
- **Login & Register Email/Password** (beserta pengiriman email verifikasi otomatis saat register).
- **Login Metode Tambahan**:
  - **Masuk sebagai Tamu (Anonymous Auth)** — cukup aktifkan toggle *Anonymous* di Firebase Console.
  - **Lanjutkan dengan Google** — mendukung Google Sign-In.
- **Stack Navigation** (`Login` → `Home` → `Details`) otomatis berdasarkan status login (`onAuthStateChanged`).
- **Tampilan Modern & Responsif** dengan ikon `@expo/vector-icons` dan komponen `StyleSheet`.

## Cara Menjalankan
1. Buka [Firebase Console](https://console.firebase.google.com/), buat project baru, lalu daftarkan aplikasi **Web (`</>`)** pada *Project Settings*.
2. Salin `firebaseConfig` ke file `FirebaseConfig.ts` (ganti placeholder `GANTI_DENGAN_...`).
3. Di Firebase Console, buka menu **Authentication → Sign-in method**, lalu aktifkan:
   - **Email/Password**
   - **Anonymous** (dan **Google** jika ingin mencoba login Google)
4. Jalankan aplikasi:
   ```bash
   npx expo start
   ```
   Scan QR code menggunakan aplikasi **Expo Go** di HP Android/iOS, atau tekan `a` jika memakai Android Emulator.
