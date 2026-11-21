// Edit this file only. Everything on the card reads from here.
// All values below are EXAMPLES.

export const config = {
  couple: {
    bride: 'Nama Pengantin Perempuan',
    groom: 'Nama Pengantin Lelaki',
    brideFull: 'Pengantin Perempuan',
    groomFull: 'Pengantin Lelaki',
  },
  parents: ['Bapa Pengantin', 'Ibu Pengantin'],

  // Local time, Malaysia (+08:00)
  date: '2027-06-12T11:00:00+08:00',
  endTime: '2027-06-12T16:00:00+08:00',
  hijri: '6 Zulhijjah 1448H',
  rsvpDeadline: 'Deadline RSVP',

  venue: {
    name: 'Dewan Seri Melati',
    address: 'Jalan Tun Razak, 50400 Kuala Lumpur',
    maps: 'https://www.google.com/maps/search/?api=1&query=Dewan+Seri+Melati+Kuala+Lumpur',
    waze: 'https://waze.com/ul?q=Dewan%20Seri%20Melati%20Kuala%20Lumpur',
  },

  program: [
    ['11.00 pg', 'Tetamu hadir & jamuan'],
    ['12.30 tgh', 'Ketibaan pengantin'],
    ['1.00 ptg', 'Majlis bersanding & doa selamat'],
    ['2.00 ptg', 'Potong kek & sesi bergambar'],
    ['4.00 ptg', 'Majlis bersurai'],
  ],
  dress: 'Tema tanah & hijau daun. Baju kurung / baju Melayu.',

  gift: {
    bank: 'Maybank',
    account: '512345678901',
    name: 'Pengantin Perempuan & Pengantin Lelaki',
  },

  // Put the mp3 in /public and set e.g. '/lagu.mp3'. null = no music button.
  music: null,

  // RSVP is on hold. Set enabled: true once the method is decided.
  rsvp: { enabled: false },

  // DRAFT sample wishes, not real.
  wishes: [
    ['Kak Long', 'Semoga berbahagia hingga ke syurga. Barakallahu lakuma!'],
    ['Pak Su Rahim', 'Selamat pengantin baru. Cepat-cepat dapat cahaya mata ya.'],
    ['Nadia & Fikri', 'Tak sabar nak datang! Kenduri kampung memang paling best.'],
    ['Cikgu Salmah', 'Doa terbaik buat Aisyah. Semoga rumah tangga sakinah.'],
  ],
};
