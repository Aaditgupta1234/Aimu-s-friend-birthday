/**
 * Personalization file for Saanvi's Birthday Surprise
 * --------------------------------------------------
 * Aashima: this is the ONLY file you need to edit to drop in
 * Saanvi's real photo, birthday video, and heartfelt message.
 *
 * Tips:
 * 1. Save Saanvi's photo inside the `assets/` folder (for example `assets/saanvi.jpg`)
 *    and update `photo.src` below.
 * 2. Save the birthday video inside the `assets/` folder (for example `assets/saanvi-video.mp4`)
 *    and update `video.src` below.
 * 3. Paste your full birthday message inside `letter.paragraphs` below —
 *    each string in the array becomes a beautifully spaced paragraph.
 */

window.BIRTHDAY_CONFIG = {
  recipientName: "SAANVI",
  creatorName: "Aashima",

  // Homepage Polaroid photo
  photo: {
    src: "assets/saanvi-placeholder.jpg", // Replace with e.g. "assets/saanvi.jpg"
    alt: "A dreamy celestial birthday portrait frame for Saanvi",
    caption: "our favorite moonlight soul",
    dateTag: "chapter of magic ✦",
  },

  // Gift 01 – Birthday Video
  video: {
    // Leave empty ("") while preparing, or set to e.g. "assets/saanvi-video.mp4"
    src: "",
    // Optional poster/thumbnail shown before playback starts
    poster: "assets/gift-video-cover.jpg",
    title: "A Little Cinema of Us",
    subtitle: "Gift 01 • Pressed Play With Love",
    note: "Dim the fairy lights, curl up somewhere cozy, and hit play whenever you're ready.",
  },

  // Gift 02 – Written Birthday Message
  letter: {
    eyebrow: "Gift 02 • Handwritten For You",
    title: "To My Dearest Saanvi",
    date: "Written under a sky full of wish-stars",
    greeting: "Happy Birthday, Saanvi,",
    // Replace these sample paragraphs with your own heartfelt message!
    paragraphs: [
      "I wanted to make you something that didn't feel like an ordinary birthday card you glance at once and tuck away — something that felt a little bit like stepping into your own quiet, sparkly corner of the universe.",
      "Every memory we share feels soft around the edges, like polaroids left beside fairy lights. Whether we're laughing at the smallest things or talking late into the night, you have this rare, effortless way of making ordinary days feel lighter, warmer, and a little more magical.",
      "Thank you for being the kind of friend who makes people feel genuinely seen, heard, and cared for. Thank you for the chaos, the comfort, the inside jokes that still make no sense to anyone else, and the steady sweetness you carry everywhere you go.",
      "This new year of yours deserves gentle mornings, dreams that unfold right on time, tiny surprises that make you smile out of nowhere, and every kind of happiness you so easily give to everyone around you. I hope you never stop believing in how brightly you shine.",
      "No matter where this next chapter takes us, know that you will always have someone cheering the loudest for you from right here — saving every little moment, rooting for every wish you make tonight, and endlessly grateful that our paths crossed.",
    ],
    closing: "With all the stars and all my love,",
    signature: "Aashima",
    ps: "P.S. I will replace this preview note with my real full-length letter in config.js — and yes, the NO button was never an option. 💗🌙",
  },
};
