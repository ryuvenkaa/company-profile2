export interface QuizQuestion {
  id: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
}

export interface MaterialQuiz {
  materialCode: string;
  materialTitle: string;
  categoryLabel: string;
  introText: string;
  questions: QuizQuestion[];
}

export const QUIZZES_BY_CODE: Record<string, MaterialQuiz> = {
  "01": {
    materialCode: "01",
    materialTitle: "Pemrograman Website (Backend)",
    categoryLabel: "Web Development & Backend",
    introText: "Uji pemahamanmu seputar logika server, REST API, database PostgreSQL, dan keamanan web!",
    questions: [
      {
        id: "web-1",
        question: "Dalam arsitektur RESTful API, metode HTTP apa yang paling tepat digunakan untuk mengambil data dari server?",
        options: ["GET", "POST", "DELETE", "PATCH"],
        correctIndex: 0,
        explanation: "Metode GET digunakan untuk meminta/mengambil data dari server tanpa mengubah isi data di database.",
      },
      {
        id: "web-2",
        question: "Database PostgreSQL yang digunakan pada portal TKJ ini termasuk dalam jenis database apa?",
        options: ["NoSQL Key-Value", "Relational Database (RDBMS)", "Graph Database", "Flat File CSV"],
        correctIndex: 1,
        explanation: "PostgreSQL adalah Relational Database Management System (RDBMS) yang menyimpan data dalam tabel terstruktur dan saling berelasi.",
      },
      {
        id: "web-3",
        question: "Format pertukaran data yang paling umum dipakai pada REST API modern karena ringan dan mudah dibaca adalah...",
        options: ["DOCX", "JSON", "BMP", "EXE"],
        correctIndex: 1,
        explanation: "JSON (JavaScript Object Notation) adalah standar format teks ringan yang dipakai untuk mengirim data antara client dan server.",
      },
      {
        id: "web-4",
        question: "Jika server membalas permintaan API dengan kode status HTTP 200, apa artinya?",
        options: [
          "Halaman tidak ditemukan",
          "Server sedang mati",
          "Permintaan berhasil diproses dengan baik (OK)",
          "Akses ditolak karena belum login",
        ],
        correctIndex: 2,
        explanation: "HTTP Status Code 200 (OK) menandakan permintaan client berhasil diproses dan server mengembalikan respons yang sesuai.",
      },
    ],
  },
  "02": {
    materialCode: "02",
    materialTitle: "Linux Server & Website Frontend",
    categoryLabel: "Linux & Server",
    introText: "Seberapa siap kamu mengelola server Ubuntu/Debian, Nginx, dan layanan web?",
    questions: [
      {
        id: "linux-1",
        question: "Perintah dasar di terminal Linux untuk melihat daftar file dan folder di dalam direktori saat ini adalah...",
        options: ["cd", "ls", "rm", "mkdir"],
        correctIndex: 1,
        explanation: "Perintah 'ls' (list) menampilkan isi file dan subfolder di direktori yang sedang aktif.",
      },
      {
        id: "linux-2",
        question: "Port standar (default) yang digunakan oleh layanan SSH untuk remote server Linux adalah...",
        options: ["Port 21", "Port 22", "Port 80", "Port 443"],
        correctIndex: 1,
        explanation: "SSH (Secure Shell) secara default berjalan pada TCP Port 22 untuk akses terminal jarak jauh secara terenkripsi.",
      },
      {
        id: "linux-3",
        question: "Perangkat lunak populer di Linux yang berfungsi sebagai web server maupun reverse proxy untuk aplikasi web adalah...",
        options: ["Nginx", "Winbox", "Wireshark", "Notepad"],
        correctIndex: 0,
        explanation: "Nginx sangat populer digunakan sebagai web server berkinerja tinggi dan reverse proxy di Ubuntu/Debian Server.",
      },
      {
        id: "linux-4",
        question: "Perintah Linux manakah yang digunakan untuk mengubah hak akses (permissions) sebuah file atau script?",
        options: ["ping", "chmod", "cat", "whoami"],
        correctIndex: 1,
        explanation: "Perintah 'chmod' (change mode) dipakai untuk mengatur izin baca (read), tulis (write), dan eksekusi (execute) suatu file.",
      },
    ],
  },
  "03": {
    materialCode: "03",
    materialTitle: "Jaringan Dasar",
    categoryLabel: "Networking",
    introText: "Ayo cek kemampuanmu tentang model OSI, IP Address, subnetting, dan alat analisis jaringan!",
    questions: [
      {
        id: "net-1",
        question: "Model referensi jaringan komputer OSI memiliki berapa jumlah lapisan (layer)?",
        options: ["4 Layer", "5 Layer", "7 Layer", "9 Layer"],
        correctIndex: 2,
        explanation: "Model OSI (Open Systems Interconnection) terdiri dari 7 layer, mulai dari Physical hingga Application.",
      },
      {
        id: "net-2",
        question: "Pada jaringan IPv4 dengan prefix /24 (subnet mask 255.255.255.0), berapa jumlah alamat IP yang dapat dipakai oleh host/perangkat?",
        options: ["256 IP", "254 IP", "128 IP", "64 IP"],
        correctIndex: 1,
        explanation: "Dari 256 total alamat di /24, 2 alamat dicadangkan untuk Network Address dan Broadcast Address, sehingga tersisa 254 IP usable.",
      },
      {
        id: "net-3",
        question: "Aplikasi yang digunakan di lab TKJ untuk menangkap dan menganalisis lalu lintas paket data jaringan secara detail adalah...",
        options: ["Wireshark", "Photoshop", "VLC Player", "WinRAR"],
        correctIndex: 0,
        explanation: "Wireshark adalah network protocol analyzer (packet sniffer) untuk melihat paket data yang lewat di jaringan.",
      },
      {
        id: "net-4",
        question: "Kabel UTP jenis Straight-Through umumnya digunakan untuk menghubungkan perangkat yang berbeda jenis, contohnya...",
        options: [
          "PC ke Switch",
          "Switch ke Switch (tanpa auto-MDIX)",
          "Router ke Router secara langsung",
          "PC ke PC langsung tanpa switch",
        ],
        correctIndex: 0,
        explanation: "Kabel Straight-Through digunakan untuk menghubungkan perangkat berbeda jenis seperti PC/Laptop ke Switch atau Router ke Switch.",
      },
    ],
  },
  "04": {
    materialCode: "04",
    materialTitle: "Konfigurasi Mikrotik",
    categoryLabel: "MikroTik RouterOS",
    introText: "Uji pemahamanmu tentang Winbox, DHCP, Firewall NAT, dan manajemen bandwidth RouterOS!",
    questions: [
      {
        id: "mt-1",
        question: "Aplikasi resmi berbasis grafis (GUI) yang paling sering digunakan untuk mengonfigurasi router MikroTik adalah...",
        options: ["Winbox", "PuTTY", "FileZilla", "VirtualBox"],
        correctIndex: 0,
        explanation: "Winbox adalah utilitas resmi MikroTik yang memungkinkan konfigurasi RouterOS melalui tampilan GUI via IP maupun MAC Address.",
      },
      {
        id: "mt-2",
        question: "Agar perangkat klien di jaringan lokal (LAN) bisa terhubung ke internet melalui satu IP publik router, aturan Firewall NAT apa yang digunakan?",
        options: ["Drop", "Masquerade", "Redirect", "Tarpit"],
        correctIndex: 1,
        explanation: "Action 'masquerade' pada chain srcnat menerjemahkan alamat IP privat klien menjadi alamat IP publik router agar bisa mengakses internet.",
      },
      {
        id: "mt-3",
        question: "Fitur di MikroTik RouterOS yang berfungsi membagi IP Address secara otomatis ke setiap perangkat siswa yang terhubung adalah...",
        options: ["DHCP Server", "Simple Queue", "Hotspot Walled Garden", "NTP Client"],
        correctIndex: 0,
        explanation: "DHCP Server secara otomatis memberikan IP Address, Subnet Mask, Gateway, dan DNS kepada klien yang terhubung.",
      },
      {
        id: "mt-4",
        question: "Jika kamu ingin membatasi kecepatan download/upload maksimal untuk setiap komputer di lab TKJ, menu apa yang paling mudah digunakan?",
        options: ["IP > DNS", "Queues > Simple Queue", "System > Identity", "Interfaces > Bridge"],
        correctIndex: 1,
        explanation: "Simple Queue adalah fitur utama MikroTik untuk membatasi dan mengelola bandwidth (kecepatan upload/download) per IP atau target.",
      },
    ],
  },
};
