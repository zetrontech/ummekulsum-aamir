/**
 * CLIENT CONFIGURATION
 * --------------------
 * Change client-specific content here. Keep quotation marks and commas intact.
 */

window.INVITATION_CONFIG = {
  site: {
    title: "Umme Kulsum & Aamir — Nikah Invitation",
    description:
      "In-sha-Allah, you are warmly invited to the Nikah of Umme Kulsum and Aamir on Sunday, 10 January 2027 at Memar Place, Solapur.",
  },

  couple: {
    brideInitial: "U",
    groomInitial: "A",
    bride: {
      name: "Umme Kulsum",
      short: "Umme Kulsum",
      relation: "Daughter of",
      parents: "Mr. Javed Gulamrasul Shaikh & Mrs. Shahista",
    },
    groom: {
      name: "Aamir",
      relation: "Son of",
      parents: "Mr. Shaukat Kasimsab Shaikh & Mrs. Rizwana",
    },
  },

  copy: {
    bismillah: "﷽",
    bismillahTranslation:
      "In the Name of Allah, the Most Beneficent, the Most Merciful",
    welcomeLine: "In-sha-Allah, we request the honour of your\npresence at the Nikah of",
    invitation:
      "",
    heroClosing:
      "as they begin their forever in\nfaith and love.",
    welcomeTitle: "A Blessed Beginning",
    welcomeBody:
      "Mr. Rajahmad Gulamrasul Shaikh solicits your gracious presence on the auspicious occasion of the Nikah of his granddaughter Umme Kulsum (G.D./o. Late Gulamrasul Rajahmad Shaikh) with Aamir, on Sunday, 10 January 2027 · 01st Sha’ban 1448 Hijri, after Namaz-e-Maghrib.",
    gifts:
      "Your love, duas, and presence are the greatest gifts we could ever ask for.",
    closing: "With Best Compliments",
    closingFrom: "from Family, Relatives & Friends",
    dua: "بَارَكَ اللَّهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ",
    duaTranslation:
      "May Allah bless you both, shower His blessings upon you, and join you together in goodness.",
  },

  wedding: {
    // Use a valid ISO date with the local UTC offset for an accurate countdown.
    isoDate: "2027-01-10T19:00:00+05:30",
    date: "January 10, 2027",
    day: "Sunday",
    time: "07:00 PM",
    timezone: "IST",
  },

  media: {
    introVideo: "./media/intro-placeholder.mp4",
    introPoster:
      "./media/intro-placeholder.webp",
    music: "./media/music-placeholder.mp3",

    gallery: [
      {
        src: "./media/gallery/01.webp",
        alt: "A softly lit wedding detail",
        caption: "",
      },
      {
        src: "./media/gallery/02.webp",
        alt: "A joyful wedding celebration",
        caption: "",
      },
      {
        src: "./media/gallery/03.webp",
        alt: "Hands held with henna",
        caption: "",
      },
    ],
  },

  program: [
    {
      time: "After Maghrib",
      title: "Namaz-e-Maghrib & Arrival",
      note: "Welcoming our guests",
    },
    {
      time: "07:00 PM",
      title: "Nikah Ceremony",
      note: "In-sha-Allah, at 7:00 p.m. sharp",
    },
    {
      time: "",
      title: "Duas & Blessings",
      note: "Family greetings & photographs",
    },
    {
      time: "",
      title: "Dinner",
      note: "Dinner after Nikah",
    },
  ],

  venue: {
    name: "Memar Place",
    address:
      "Shanti Nagar, Swagat Nagar Road, Solapur",
    mapUrl: "https://maps.app.goo.gl/G3xeiD1aRHdXEuuW7",
  },

dressCode: {
  title: "",
  description: "",
  swatches: [],
},

  preWeddingEvents: [
    {
      name: "Walima",
      date: "Monday, January 11, 2027",
      time: "7:30 PM – 10:00 PM",
      location: "Mannat Function Hall, Solapur",
      mapLink: "https://www.google.com/maps/search/?api=1&query=Mannat+Function+Hall+Solapur",
    },
  ],

  rsvp: {
    deadline: "Kindly respond by December 20, 2026",
    contact: "For assistance, call +91 80759 88090",
    fields: {
      name: "Your full name",
      email: "Email address",
      attendance: ["Joyfully accepts", "Regretfully declines"],
      guests: ["1 guest", "2 guests", "3 guests", "4 guests"],
      note: "Dietary notes or a message for the couple",
    },
  },

theme: {
  ivory: "#F1E3CE",       /* warm candlelit cream */
  plum: "#3A070C",        /* deepest burgundy */
  lavender: "#6F0B17",    /* wine red */
  mauve: "#A51520",       /* rose/crimson accent */
  lilac: "#D0B294",       /* warm nude / muted beige */
  champagne: "#C9A35F",   /* antique gold */
},
};
