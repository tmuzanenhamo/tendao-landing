// The short films of the app. Each is a silent screen recording of a made-up
// school. The files are in public/videos: a film and its still, by this name.
// The words beside a film on the page must say what it shows, for anybody
// who cannot see it or does not want to spend the data.
export const videos = {
  schoolDay: {
    file: 'a-school-day',
    title: 'A school day with Tendao',
    description:
      'A register is taken, homework is marked with feedback, and a fee payment reaches the parent’s phone.',
    seconds: 30,
    wide: true,
  },
  notesToTutor: {
    file: 'notes-to-tutor-answer',
    title: 'From a teacher’s notes to a tutor’s answer',
    description:
      'A teacher adds a PDF of class notes and approves the page. A pupil asks about it, and the tutor’s answer links to that page.',
    seconds: 45,
    wide: true,
  },
  photoOfWorking: {
    file: 'photo-of-your-working',
    title: 'Send the tutor a photo of your working',
    description:
      'A pupil stuck on a quadratic equation sends a photo of their page, and the tutor guides them through the next steps.',
    seconds: 35,
    wide: false,
  },
  reportCard: {
    file: 'marks-to-report-card',
    title: 'From marks to a published report card',
    description:
      'A teacher adds comments, the office reviews and publishes the report cards, and a parent opens one on a phone.',
    seconds: 25,
    wide: false,
  },
  billToBalance: {
    file: 'bill-to-balance',
    title: 'From a bill to a balance',
    description:
      'A $170 invoice is part paid with $120 of mobile money. The receipt is printed and the parent sees $50 still owed.',
    seconds: 20,
    wide: false,
  },
  forParents: {
    file: 'marks-and-fees-for-parents',
    title: 'Check your child’s marks and fees',
    description:
      'A parent opens their child’s schoolwork, reads the mark and the teacher’s feedback, then checks the fee balance.',
    seconds: 25,
    wide: false,
  },
} as const;

export type Video = (typeof videos)[keyof typeof videos];

/** The day the films went on the site, which search engines ask for. */
export const VIDEOS_ADDED = '2026-12-29';
