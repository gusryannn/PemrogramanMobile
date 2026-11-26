# Laporan Tugas Mandiri — Koneksi Firebase dengan React Native (Expo)

**Nama:** *(Isi Nama Anda)*  
**NIM:** *(Isi NIM Anda)*  
**Mata Kuliah:** Pemrograman Mobile  

---

## 1. Halaman Login (Email/Password + Metode Tambahan)

![Halaman Login](./screenshots/01-login.png)

**Penjelasan:**  
Halaman Login menggunakan Firebase Authentication dengan tiga metode autentikasi:
1. **Email & Password** melalui input form yang dilengkapi ikon dan tombol tampil/sembunyikan password.
2. **Google Sign-In** (*Lanjutkan dengan Google*).
3. **Anonymous Sign-In** (*Masuk sebagai Tamu*).

Tampilan dibuat menggunakan komponen `StyleSheet` dan `@expo/vector-icons` agar lebih rapi, modern, dan responsif.

---

## 2. Halaman Register (Pembuatan Akun Baru)

![Halaman Register](./screenshots/02-register.png)

**Penjelasan:**  
Ketika pengguna memilih tab **Register**, mengisi Email dan Password, lalu menekan tombol **Buat Akun**, aplikasi menjalankan fungsi `createUserWithEmailAndPassword` dan `sendEmailVerification` dari Firebase Authentication untuk mendaftarkan akun baru sekaligus mengirimkan email verifikasi.

---

## 3. Halaman Home setelah Login Email & Password

![Halaman Home Email & Password](./screenshots/03-home-email.png)

**Penjelasan:**  
Setelah proses registrasi atau login berhasil, `onAuthStateChanged` di `App.tsx` otomatis mengarahkan pengguna ke halaman **Beranda (Home)**. Halaman ini menampilkan email pengguna yang sedang aktif, badge metode login (**Email & Password**), tombol **Lihat Detail Akun**, dan tombol **Logout**.

---

## 4. Halaman Detail Akun

![Halaman Detail Akun](./screenshots/04-details.png)

**Penjelasan:**  
Halaman **Detail Akun** menampilkan informasi lengkap akun yang sedang login dari Firebase Authentication, meliputi **User ID (UID)**, **Email**, **Status Verifikasi** (beserta tombol **Kirim Ulang Email Verifikasi** jika belum terverifikasi), **Provider**, waktu pembuatan akun (**Dibuat Pada**), dan **Login Terakhir**.

---

## 5. Login dengan Metode Tambahan — Anonymous (Tamu)

![Halaman Home Anonymous](./screenshots/05-home-anonymous.png)

**Penjelasan:**  
Sebagai eksplorasi metode autentikasi lain sesuai instruksi tugas, aplikasi mendukung login tanpa email/password menggunakan `signInAnonymously`. Setelah berhasil masuk sebagai tamu, aplikasi menampilkan label **Pengguna Tamu** dengan badge **Anonymous (Tamu)** pada halaman **Beranda**.

---

## 6. Link Repository GitHub
- **Repository GitHub:** https://github.com/gusryannn/PemrogramanMobile/tree/modul-5-firebase
