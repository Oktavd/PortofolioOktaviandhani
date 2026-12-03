// ===== PILIHAN BAHASA (Indonesia / Inggris) =====
//
// Cara kerjanya:
// 1. Teks Indonesia tetap ditulis langsung di index.html.
// 2. Setiap teks yang bisa diterjemahkan diberi atribut data-i18n="kunci".
// 3. Terjemahan Inggrisnya ada di daftar "terjemahan" di bawah ini.
// 4. Saat tombol EN ditekan, teks diganti. Saat ID ditekan, teks asli dikembalikan.

var terjemahan = {
  en: {
    // Menu
    'nav.home': 'Home',
    'nav.about': 'About Me',
    'nav.projects': 'Portfolio',
    'nav.contact': 'Contact',

    // Home
    'hero.greet': "Hello Everyone, I'm",
    'hero.role': 'TJKT (Computer Network &amp; Telecommunications) student at <strong>SMKN 2 Kudus</strong>',
    'hero.desc': 'This website contains my short portfolio. I am interested in network security and software programming.',
    'hero.contact': 'Contact Me',
    'hero.cv': 'Download CV &amp; Certificates',

    // Tentang saya
    'about.title': 'About Me',
    'about.desc': 'I am a TKJ student interested in network security and software programming. I am proficient in subnetting, VLANs, and basic firewalls, and I enjoy learning independently through virtual labs. I want to study network security and software programming at university.',
    'about.school': 'School',
    'about.major': 'Major',
    'about.firewall': 'Basic firewall',
    'about.prog': 'C# programming',

    // Skill
    'skill.title': 'Skills',
    'skill.sub': 'Skills I have learned and practiced',
    'skill.prog': 'Programming',
    'skill.os': 'Operating system',
    'skill.net': 'Networking',
    'skill.subnetting': 'Subnetting',
    'skill.config': 'Configuration',

    // Proyek
    'proj.title': 'Projects',
    'proj.sub': 'see what I have built',
    'proj.tag.net': 'Networking',
    'proj.2.title': 'Mikrotik Configuration',
    'proj.3.title': 'Debian Web Server',
    'proj.4.title': 'Business-Based Software Development',
    'proj.1.desc': 'A fiber-optic internet network installed all the way to the home.',
    'proj.2.desc': 'Mikrotik router setup to manage and secure the network.',
    'proj.3.desc': 'A web server on Debian that serves websites so they can be accessed.',
    'proj.4.desc': 'An application built to support business needs.',

    // Pengalaman
    'exp.title': 'Experience',
    'exp.cat.edu': 'Education',
    'exp.cat.intern': 'Internship',
    'exp.cat.contest': 'Competition',
    'exp.cat.org': 'Organization',
    'exp.1': 'TJKT student at SMKN 2 Kudus',
    'exp.2': 'Intern at PT. Media Sarana Data (GMEDIA)',
    'exp.3': 'Participant in the National School Website Development Competition JHIC 2025',
    'exp.4': 'Participant in the District Student Competency Competition',
    'exp.5': 'OSIS (Student Council) Board Member at SMKN 2 Kudus for 2 Terms',

    // Prestasi
    'ach.title': 'Achievements',
    'ach.finalist': 'Finalist',
    'ach.desc': 'National School Website Development Competition (JHIC 2025)',

    // Kontak
    'contact.title': 'Contact',
    'contact.intro': 'Have a question or want to talk? Send a message and I will reply as soon as possible.',
    'contact.account': 'Account',
    'form.name': 'Name',
    'form.message': 'Message',
    'form.send': 'Send message'
  }
};

// Kalimat pembuka pesan WhatsApp untuk tiap bahasa
var salam = {
  id: 'Halo, saya ',
  en: "Hello, I'm "
};

var bahasaAktif = 'id';   // bahasa yang sedang dipakai

// Simpan teks Indonesia asli supaya bisa dikembalikan
document.querySelectorAll('[data-i18n]').forEach(function (el) {
  el.dataset.asli = el.innerHTML;
});
document.querySelectorAll('[data-i18n-title]').forEach(function (el) {
  el.dataset.judulAsli = el.title;
});

// Ganti seluruh halaman ke bahasa tertentu ('id' atau 'en')
function setBahasa(bhs) {
  bahasaAktif = bhs;
  document.documentElement.lang = bhs;   // beri tahu browser bahasa halaman

  // Ganti teks biasa
  document.querySelectorAll('[data-i18n]').forEach(function (el) {
    var kunci = el.getAttribute('data-i18n');
    if (bhs === 'id') {
      el.innerHTML = el.dataset.asli;
    } else if (terjemahan.en[kunci]) {
      el.innerHTML = terjemahan.en[kunci];
    }
  });

  // Ganti tulisan tooltip (titik navigasi di kanan)
  document.querySelectorAll('[data-i18n-title]').forEach(function (el) {
    var kunci = el.getAttribute('data-i18n-title');
    if (bhs === 'id') {
      el.title = el.dataset.judulAsli;
    } else if (terjemahan.en[kunci]) {
      el.title = terjemahan.en[kunci];
    }
  });

  // Tandai tombol ID / EN yang sedang aktif
  document.querySelectorAll('.bhs').forEach(function (tombol) {
    tombol.classList.toggle('aktif', tombol.getAttribute('data-bhs') === bhs);
  });

  // Ingat pilihan bahasa untuk kunjungan berikutnya
  try {
    localStorage.setItem('bahasa', bhs);
  } catch (e) {}
}

// Pasang aksi klik pada tombol ID dan EN
document.querySelectorAll('.bhs').forEach(function (tombol) {
  tombol.addEventListener('click', function () {
    setBahasa(tombol.getAttribute('data-bhs'));
  });
});

// Saat halaman dibuka: pakai bahasa yang dipilih sebelumnya (kalau ada)
try {
  if (localStorage.getItem('bahasa') === 'en') {
    setBahasa('en');
  }
} catch (e) {}
