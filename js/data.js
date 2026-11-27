// Curriculum data for IPAS: Magnet & Listrik
window.IPASData = {
  levels: [
    { level: 1, title: 'Ilmuwan Pemula', minXp: 0 },
    { level: 2, title: 'Penjelajah Kutub', minXp: 150 },
    { level: 3, title: 'Teknisi Arus', minXp: 350 },
    { level: 4, title: 'Arsitek Sirkuit', minXp: 600 },
    { level: 5, title: 'Master Elektromagnet', minXp: 900 },
    { level: 6, title: 'Profesor Energi', minXp: 1250 }
  ],

  zones: [
    {
      id: 'zone-1',
      view: 'zone-1',
      icon: '🧲',
      title: 'Zona 1: Pulau Magnet',
      desc: 'Kenali benda magnetis vs non-magnetis serta hukum tarik-menarik & tolak-menolak kutub magnet.',
      reward: '+160 XP & Lencana Kutub'
    },
    {
      id: 'zone-2',
      view: 'zone-2',
      icon: '⚡',
      title: 'Zona 2: Lembah Arus',
      desc: 'Lakukan eksperimen listrik statis balon dan uji berbagai bahan konduktor vs isolator.',
      reward: '+160 XP & Lencana Konduktor'
    },
    {
      id: 'zone-3',
      view: 'zone-3',
      icon: '💡',
      title: 'Zona 3: Kota Sirkuit',
      desc: 'Rakit rangkaian seri dan paralel secara interaktif serta pecahkan 3 misi insinyur kota.',
      reward: '+180 XP & Lencana Arsitek'
    },
    {
      id: 'zone-4',
      view: 'zone-4',
      icon: '⚙️',
      title: 'Zona 4: Benteng Elektromagnet',
      desc: 'Atur lilitan kawat dan baterai untuk mengendalikan kekuatan magnet buatan listrik.',
      reward: '+180 XP & Lencana Elektromagnet'
    },
    {
      id: 'quiz',
      view: 'quiz',
      icon: '🏆',
      title: 'Boss Arena: Kuis Petir',
      desc: 'Uji seluruh pemahamanmu tentang Magnet & Listrik dalam tantangan 10 soal berhadiah gelar Profesor!',
      reward: '+250 XP & Lencana Juara'
    }
  ],

  badges: [
    { id: 'pole_master', icon: '🧲', name: 'Penakluk Kutub', desc: 'Selesaikan Zona 1: Pulau Magnet' },
    { id: 'conductor_detective', icon: '🔌', name: 'Detektif Konduktor', desc: 'Selesaikan Zona 2: Lembah Arus' },
    { id: 'circuit_architect', icon: '💡', name: 'Arsitek Sirkuit', desc: 'Selesaikan semua misi Zona 3' },
    { id: 'emag_engineer', icon: '⚙️', name: 'Master Elektromagnet', desc: 'Selesaikan semua misi Zona 4' },
    { id: 'quiz_champion', icon: '⚡', name: 'Juara Kuis Petir', desc: 'Skor minimal 70% di Boss Arena' },
    { id: 'energy_professor', icon: '🎓', name: 'Profesor Energi', desc: 'Kumpulkan minimal 12 bintang' }
  ],

  sortItems: [
    { name: 'Penjepit Kertas Besi', emoji: '📎', hint: 'Terbuat dari kawat besi ringan', magnetis: true, reason: 'Besi adalah bahan feromagnetik sehingga ditarik kuat oleh magnet.' },
    { name: 'Penghapus Karet', emoji: '🧽', hint: 'Terbuat dari karet lunak', magnetis: false, reason: 'Karet tidak mengandung unsur magnetik sehingga tidak ditarik magnet.' },
    { name: 'Paku Baja', emoji: '🔩', hint: 'Paku bangunan dari logam baja', magnetis: true, reason: 'Baja merupakan campuran besi dan karbon yang bersifat magnetis.' },
    { name: 'Sendok Kayu', emoji: '🥄', hint: 'Sendok masak dari kayu jati', magnetis: false, reason: 'Kayu merupakan benda non-magnetis.' },
    { name: 'Jarum Jahit', emoji: '🪡', hint: 'Jarum logam tipis mengilap', magnetis: true, reason: 'Jarum jahit terbuat dari baja sehingga mudah ditarik magnet.' },
    { name: 'Botol Plastik', emoji: '🧴', hint: 'Kemasan minuman berbahan plastik', magnetis: false, reason: 'Plastik tidak dapat ditarik oleh magnet.' },
    { name: 'Kunci Besi', emoji: '🔑', hint: 'Kunci gembok berbahan besi/nikel', magnetis: true, reason: 'Besi dan nikel termasuk bahan feromagnetik.' },
    { name: 'Gelas Kaca', emoji: '🥛', hint: 'Wadah minum dari kaca bening', magnetis: false, reason: 'Kaca tidak ditarik magnet dan dapat ditembus medan magnet tipis.' }
  ],

  conductorMaterials: [
    { id: 'copper', name: 'Kawat Tembaga', emoji: '🥉', isConductor: true, note: 'Tembaga adalah konduktor listrik yang sangat baik dan sering dipakai di dalam kabel.' },
    { id: 'rubber', name: 'Karet Gelang', emoji: '⭕', isConductor: false, note: 'Karet adalah isolator sehingga memutus aliran arus listrik.' },
    { id: 'iron_nail', name: 'Paku Besi', emoji: '🔩', isConductor: true, note: 'Besi merupakan logam konduktor sehingga lampu menyala terang.' },
    { id: 'plastic_spoon', name: 'Sendok Plastik', emoji: '🥄', isConductor: false, note: 'Plastik termasuk isolator yang aman melindungi tangan dari setrum.' },
    { id: 'alu_foil', name: 'Aluminium Foil', emoji: '🧻', isConductor: true, note: 'Aluminium adalah logam ringan penghantar arus listrik (konduktor).' },
    { id: 'wood_stick', name: 'Stik Kayu Kering', emoji: '🪵', isConductor: false, note: 'Kayu kering bersifat isolator sehingga elektron tidak bisa mengalir.' }
  ],

  circuitMissions: [
    {
      id: 1,
      text: 'Misi 1/3: Rakit rangkaian <strong>Paralel</strong> di mana <strong>Lampu 1 menyala</strong> dan <strong>Lampu 2 padam</strong>!',
      check: (s) => s.mode === 'parallel' && s.mainSwitch && s.l1Installed && !s.l2Installed,
      hint: 'Pilih mode Paralel, pastikan Sakelar Utama ON, Lampu 1 terpasang, dan lepaskan Lampu 2.'
    },
    {
      id: 2,
      text: 'Misi 2/3: Buat rangkaian <strong>Seri</strong> di mana <strong>kedua lampu menyala</strong> menggunakan tegangan <strong>4.5 V (3 Baterai)</strong>!',
      check: (s) => s.mode === 'series' && s.mainSwitch && s.l1Installed && s.l2Installed && s.batteries === 3,
      hint: 'Gunakan mode Seri, nyalakan Sakelar Utama, pasang L1 & L2, dan geser baterai ke 3 (4.5 V).'
    },
    {
      id: 3,
      text: 'Misi 3/3: Buktikan ciri <strong>Seri</strong>! Pada mode Seri, jika <strong>Lampu 1 dilepas</strong>, apa yang terjadi pada Lampu 2? Atur agar terlihat!',
      check: (s) => s.mode === 'series' && s.mainSwitch && !s.l1Installed && s.l2Installed,
      hint: 'Pilih mode Seri, nyalakan Sakelar Utama, lepaskan Lampu 1, dan biarkan Lampu 2 terpasang (keduanya padam!).'
    }
  ],

  emagMissions: [
    {
      id: 1,
      text: 'Misi 1/3: Atur lilitan kawat & baterai agar elektromagnet mengangkat <strong>tepat 6 klip kertas</strong>!',
      targetClips: 6,
      hint: 'Petunjuk: Kekuatan = (Lilitan ÷ 5) × Jumlah Baterai. Coba 15 lilitan dengan 2 baterai, atau 10 lilitan dengan 3 baterai!'
    },
    {
      id: 2,
      text: 'Misi 2/3: Buat elektromagnet super kuat yang mampu mengangkat <strong>tepat 12 klip kertas</strong>!',
      targetClips: 12,
      hint: 'Petunjuk: Gunakan 20 lilitan × 3 baterai, atau 30 lilitan × 2 baterai.'
    },
    {
      id: 3,
      text: 'Misi 3/3: Capai daya tarik maksimal <strong>18 klip kertas</strong> dengan arus menyala!',
      targetClips: 18,
      hint: 'Petunjuk: Maksimalkan jumlah lilitan (30) dan jumlah baterai (3).'
    }
  ],

  quizBank: [
    {
      q: 'Benda berikut yang seluruhnya dapat ditarik kuat oleh magnet (feromagnetik) adalah ...',
      opts: ['Kaca, kayu, dan plastik', 'Besi, baja, dan nikel', 'Aluminium, karet, dan kertas', 'Tembaga, emas, dan kain'],
      ans: 1,
      exp: 'Besi, baja, nikel, dan kobalt adalah logam feromagnetik yang ditarik kuat oleh magnet.'
    },
    {
      q: 'Apa yang terjadi jika Kutub Utara sebuah magnet didekatkan dengan Kutub Utara magnet lain?',
      opts: ['Saling tarik-menarik', 'Saling tolak-menolak', 'Menempel sangat kuat', 'Kehilangan gaya magnetnya'],
      ans: 1,
      exp: 'Kutub magnet yang senama (U–U atau S–S) akan selalu saling tolak-menolak.'
    },
    {
      q: 'Bagian magnet yang memiliki gaya tarik paling kuat terletak pada ...',
      opts: ['Bagian tengah magnet', 'Seluruh permukaan secara merata', 'Kedua ujung kutub magnet', 'Sisi samping magnet'],
      ans: 2,
      exp: 'Garis gaya magnet paling rapat di kedua ujung kutub (Utara dan Selatan), sehingga tarikan terkuat ada di kutub.'
    },
    {
      q: 'Penggaris plastik yang digosokkan ke rambut kering dapat menarik sobekan kertas kecil. Peristiwa ini menunjukkan gejala ...',
      opts: ['Listrik dinamis', 'Elektromagnet', 'Listrik statis', 'Induksi magnet'],
      ans: 2,
      exp: 'Gesekan memindahkan elektron ke penggaris sehingga terjadi penumpukan muatan diam sementara yang disebut listrik statis.'
    },
    {
      q: 'Mengapa kabel listrik di rumah selalu dibungkus dengan bahan plastik atau karet?',
      opts: ['Agar kabel terlihat warna-warni', 'Karena plastik/karet adalah isolator pencegah sengatan listrik', 'Agar arus listrik mengalir lebih cepat', 'Karena plastik bisa menghasilkan listrik'],
      ans: 1,
      exp: 'Plastik dan karet adalah isolator yang tidak menghantarkan listrik sehingga aman saat disentuh.'
    },
    {
      q: 'Di antara bahan berikut, manakah yang termasuk konduktor listrik paling umum digunakan pada inti kabel?',
      opts: ['Kayu jati', 'Tembaga', 'Karet sintetis', 'Kaca bening'],
      ans: 1,
      exp: 'Tembaga merupakan logam konduktor yang sangat baik, lentur, dan harganya terjangkau untuk inti kabel.'
    },
    {
      q: 'Pada rangkaian listrik di rumah (ruang tamu, kamar, dapur), jenis rangkaian yang digunakan adalah ...',
      opts: ['Rangkaian seri karena hemat kabel', 'Rangkaian paralel agar tiap lampu bisa dinyalakan terpisah', 'Rangkaian terbuka terus-menerus', 'Rangkaian statis tanpa sakelar'],
      ans: 1,
      exp: 'Rangkaian paralel memungkinkan setiap lampu menyala terang dan dimatikan terpisah tanpa mematikan ruangan lain.'
    },
    {
      q: 'Jika salah satu lampu pada rangkaian SERI dilepas atau putus, maka lampu lainnya akan ...',
      opts: ['Menyala lebih terang', 'Tetap menyala normal', 'Ikut padam semua', 'Berkedip-kedip'],
      ans: 2,
      exp: 'Rangkaian seri hanya memiliki satu jalur arus. Jika satu titik terputus, rangkaian menjadi terbuka dan semua lampu padam.'
    },
    {
      q: 'Bagaimana cara memperbesar kekuatan gaya tarik sebuah elektromagnet?',
      opts: ['Mengurangi jumlah lilitan kawat', 'Mengganti paku besi dengan pensil kayu', 'Menambah jumlah lilitan kawat dan jumlah baterai', 'Memutus sakelar arus listrik'],
      ans: 2,
      exp: 'Kekuatan elektromagnet berbanding lurus dengan jumlah lilitan kawat dan besar kuat arus (jumlah baterai).'
    },
    {
      q: 'Peralatan berikut yang bekerja dengan memanfaatkan prinsip elektromagnet adalah ...',
      opts: ['Bel listrik dan speaker', 'Termometer raksa', 'Penggaris kayu', 'Kaca pembesar'],
      ans: 0,
      exp: 'Bel listrik, speaker, motor listrik, dan kereta Maglev bekerja mengubah energi listrik menjadi medan magnet (elektromagnet).'
    },
    {
      q: 'Tindakan berikut ini dapat menghilangkan sifat kemagnetan suatu batang magnet, KECUALI ...',
      opts: ['Dipukul-pukul dengan palu secara keras', 'Dibakar atau dipanaskan hingga suhu tinggi', 'Disimpan berjauhan dengan api di dalam kotak khusus', 'Dialiri arus listrik bolak-balik (AC)'],
      ans: 2,
      exp: 'Membakar, memukul keras, dan mengaliri arus AC mengacaukan arah magnet elementer sehingga sifat magnet hilang.'
    },
    {
      q: 'Alat yang berfungsi untuk menyambung dan memutus aliran arus listrik pada suatu rangkaian disebut ...',
      opts: ['Resistor', 'Sakelar', 'Sekring', 'Generator'],
      ans: 1,
      exp: 'Sakelar membuka rangkaian (OFF) untuk memutus arus dan menutup rangkaian (ON) agar arus mengalir.'
    }
  ]
};
