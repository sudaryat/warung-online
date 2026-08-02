// =========================================================
// GANTI DATA DI BAWAH INI SESUAI TOKO/WARUNG KAMU
// =========================================================

export const store = {
  name: "Warung Sari",
  tagline: "Bakso tahu & rice bowl homemade, dianter hangat ke depan pintu",
  // Nomor WhatsApp tujuan pesanan. Format: kode negara tanpa "+" atau "0" di depan.
  // Contoh: 0812-3456-7890 -> "6281234567890"
  whatsappNumber: "6285111869946",
  // Jam buka, alamat singkat, dsb (opsional, tampil di footer)
  hours: "Buka setiap hari, 09.00 - 21.00",
  area: "Palembang & sekitarnya",
  // Metode pembayaran yang diterima, tampil bisa di-scroll di panel keranjang
  paymentMethods: [
    { label: "Cash/COD", detail: "Bayar di tempat" },
    { label: "Transfer Bank", detail: "BCA/BRI/Mandiri" },
    { label: "QRIS", detail: "Semua e-wallet & m-banking" },
    { label: "DANA", detail: "" },
    { label: "OVO", detail: "" },
    { label: "GoPay", detail: "" },
  ],
};

export const categories = [
  {
    id: "bakso-tahu",
    label: "Bakso & Tahu",
    items: [
      {
        id: "bakso-tahu-crab",
        name: "Bakso Tahu Topping Stick Crab",
        desc: "Tahu isi adonan bakso, topping stick crab, digoreng renyah",
        price: 2000,
        image: "/menu/bakso-tahu-crab.png",
      },
    ],
  },
  {
    id: "rice-bowl",
    label: "Rice Bowl",
    items: [
      {
        id: "ricebowl-ayam-suir",
        name: "RiceBowl Ayam Suir",
        desc: "Nasi, ayam suwir bumbu pedas, kremesan, mentimun segar",
        price: 10000,
        image: "/menu/ricebowl-ayam-suir.png",
      },
      {
        id: "ricebowl-cumi",
        name: "RiceBowl Cumi",
        desc: "Nasi, tumis cumi bumbu hitam pedas manis, kremesan, mentimun",
        price: 10000,
        image: "/menu/ricebowl-cumi.png",
      },
      {
        id: "ricebowl-ikan-tuna",
        name: "RiceBowl Ikan Tuna",
        desc: "Nasi, suwiran tuna bumbu sambal, kremesan, mentimun segar",
        price: 10000,
        image: "/menu/ricebowl-ikan-tuna.png",
      },
      {
        id: "nasi-briyani",
        name: "Nasi Briyani Ayam Istimewa",
        desc: "Nasi briyani rempah, ayam bumbu briyani, taburan bawang goreng, kacang mede, kismis, lengkap dengan acar sayur & sambal",
        price: 15000,
        image: "/menu/nasi-briyani.png",
      },
    ],
  },
  {
    id: "mie",
    label: "Mie",
    items: [
      {
        id: "mie-ayam",
        name: "Mie Ayam",
        desc: "Mie ayam gurih dengan potongan ayam kecap, sawi, daun bawang, bawang goreng",
        price: 10000,
        image: "/menu/mie-ayam.png",
      },
    ],
  },
  {
    id: "roti-risol",
    label: "Roti & Risol",
    items: [
      {
        id: "roti-isi-tape",
        name: "Gabin Tape",
        desc: "Gabin panggang renyah, isi tape manis legit",
        price: 5000,
        image: "/menu/roti-isi-tape.png",
      },
      {
        id: "risol-coklat",
        name: "Risol Coklat",
        desc: "Risol renyah isi coklat leleh, cocok buat camilan manis",
        price: 3000,
        image: "/menu/risol-coklat.png",
      },
      {
        id: "risol-rogut",
        name: "Risol Rogut",
        desc: "Risol crispy isi ragout ayam & sayur creamy",
        price: 3000,
        image: "/menu/risol-rogut.png",
      },
      {
        id: "risol-bolognes",
        name: "Risol Bolognes",
        desc: "Risol crispy isi bolognese daging sapi gurih",
        price: 3000,
        image: "/menu/risol-bolognes.png",
      },
      {
        id: "risol-matcha",
        name: "Risol Matcha",
        desc: "Risol renyah rasa matcha, isi lumer, taburan gula halus",
        price: 3000,
        image: "/menu/risol-matcha.png",
      },
      {
        id: "risol-mayo",
        name: "Risol Mayo",
        desc: "Risol crispy isi smoked beef/ham, keju leleh, dan mayo gurih",
        price: 3000,
        image: "/menu/risol-mayo.png",
      },
      {
        id: "risol-mayo-keju",
        name: "Risol Mayo Keju",
        desc: "Risol crispy isi smoked beef, keju leleh melimpah, dan mayo",
        price: 3000,
        image: "/menu/risol-mayo-keju.png",
      },
    ],
  },
];
