export const wedding = {
  couple: {
    groom: { name: "Arkan Pradipta", parents: "Putra dari Bapak Hendra & Ibu Rina Pradipta", instagram: "" },
    bride: { name: "Nadira Putri", parents: "Putri dari Bapak Dimas & Ibu Sari Putri", instagram: "" },
    shortNames: "Arkan & Nadira",
    tagline: "a love written in the stars",
  },
  date: "2027-06-19T09:00:00+07:00",
  dateLabel: "19 Juni 2027",
  calendar: { month: "JUNI", year: "2027", day: 19 },
  event: {
    title: "Akad & Resepsi",
    date: "Sabtu, 19 Juni 2027",
    start: "09.00", end: "14.00 WIB",
    venue: "Taman Kembang Setaman",
    address: "Jl. Kemuning Raya No. 18, Cilandak, Jakarta Selatan 12430",
    mapsUrl: "https://maps.google.com/?q=Taman+Kembang+Setaman+Jakarta",
  },
  guests: { andra001: "Andra", family001: "Keluarga Bapak Hadi", friend001: "Sahabat Arkan & Nadira", y75l23s6: "Bapak/Ibu/Saudara/i" },
  invitation: "Dengan memohon rahmat dan ridho Allah SWT, kami bermaksud menyelenggarakan pernikahan putra-putri kami. Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu.",
  story: [
    { date: "Mei 2021", title: "Sebuah Kebetulan", text: "Kami bertemu di sebuah sore yang biasa, tanpa tahu bahwa percakapan kecil itu akan menjadi awal dari segalanya.", image: "story-1.jpg" },
    { date: "Desember 2024", title: "Janji yang Terucap", text: "Di antara keluarga dan doa-doa hangat, kami mengikat niat untuk berjalan beriringan selamanya.", image: "story-2.jpg" },
    { date: "Juni 2027", title: "Selamanya Dimulai", text: "Kini, dengan hati penuh syukur, kami melangkah menuju bab paling indah dalam kisah kami.", image: "story-3.jpg" },
  ],
  images: {
    coverGroom: "cover-groom.jpg", coverBride: "cover-bride.jpg",
    groomPortrait: "groom-portrait.jpg", bridePortrait: "bride-portrait.jpg",
    story1: "story-1.jpg", story2: "story-2.jpg", story3: "story-3.jpg",
  },
  music: "wedding-waltz.mp3",
  gift: { bank: "Bank BCA", holder: "Nadira Putri", account: "1234567890" },
  sampleWishes: [
    { name: "Dina & Fajar", message: "Semoga selalu menjadi rumah paling teduh bagi satu sama lain. Selamat menempuh hidup baru!", demo: true },
    { name: "Keluarga Pradipta", message: "Doa terbaik untuk perjalanan indah kalian. Semoga cinta dan kasih sayang senantiasa menyertai.", demo: true },
    { name: "Maya", message: "Akhirnya hari yang ditunggu tiba! Bahagia selalu, Arkan dan Nadira.", demo: true },
  ],
};

export function guestFromLocation() {
  const id = new URLSearchParams(window.location.search).get("guest");
  return (id && wedding.guests[id]) || "Tamu Undangan";
}
