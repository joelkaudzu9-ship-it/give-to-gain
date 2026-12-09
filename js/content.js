/* ============================================
   GIVE TO GAIN — STORIES CONTENT
   This is the ONLY file you edit to add testimonies,
   impact highlights, videos and photos.
   Anything left empty ([]) is hidden from the site.
   Preview with sample content: open the site with ?demo=1
   ============================================ */

window.GTG_CONTENT = {

    /* ---------- WHAT YOUR GIVING MADE POSSIBLE ----------
       Real highlights from previous events (minutes item 3.5).
       { figure: 'K10,000', title: 'Meals for a small group', text: 'Optional one-line detail', event: 'Premed Welcoming Function' }
       "figure" is optional — use a number too, e.g. '120 students'. */
    impact: [
    ],

    /* ---------- TESTIMONIES ----------
       { quote: 'What this event meant to me...',
         name: 'Chikondi M.',            // first name + initial is fine
         detail: 'Year 1, MBBS',         // optional
         event: 'Premed Welcoming Function',
         video: 'https://youtu.be/XXXX'  // optional: video testimony
       }
       Only add testimonies people have agreed to share. */
    testimonies: [
    ],

    /* ---------- VIDEOS ----------
       YouTube — just paste the link. Add a time to jump to a moment,
       and "end" (seconds) to stop at a certain point, so ONE long
       recording can become several short clips:
       { title: 'Opening worship', event: 'Premed Welcoming Function',
         url: 'https://www.youtube.com/watch?v=XXXX&t=95', end: 240 }
       Your own clip (keep it small, ~20MB, MP4/H.264):
       { title: 'Highlights', event: 'Conversations That Count',
         src: 'assets/videos/highlights.mp4', poster: 'assets/videos/highlights.jpg' } */
    videos: [
        { title: 'Shammah Vocals live', event: 'Premed Welcoming Function',
          src: 'assets/videos/premed-welcome-1.mp4', poster: 'assets/videos/premed-welcome-1.jpg' },
        { title: 'On stage with Shammah Vocals', event: 'Premed Welcoming Function',
          src: 'assets/videos/premed-welcome-2.mp4', poster: 'assets/videos/premed-welcome-2.jpg' },
        { title: 'Hands up in the crowd', event: 'Premed Welcoming Function',
          src: 'assets/videos/premed-welcome-3.mp4', poster: 'assets/videos/premed-welcome-3.jpg' }
    ],

    /* ---------- PHOTOS ----------
       Put images in assets/gallery/ (resize to ~1600px wide, JPG).
       { src: 'assets/gallery/welcome-01.jpg', alt: 'Students sharing a meal', caption: 'Optional caption', event: 'Premed Welcoming Function' } */
    photos: [
    ]
};
