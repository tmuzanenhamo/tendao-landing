export const roles = [
  'Head',
  'Bursar',
  'Teacher',
  'Boarding staff',
  'Parent',
  'Pupil',
] as const;
export type Role = (typeof roles)[number];

export type MapBox = {
  name: string;
  body: string;
  /** Who works with it or sees their own part of it, as the app's menu has it. */
  who: readonly Role[];
  href?: string;
  /** Off until the school switches it on. */
  optional?: boolean;
};

const everyone = roles;
const office: readonly Role[] = ['Head', 'Bursar'];
const staff: readonly Role[] = ['Head', 'Teacher'];
const school: readonly Role[] = ['Head', 'Teacher', 'Parent', 'Pupil'];
const house: readonly Role[] = ['Head', 'Boarding staff'];

// Read off `src/lib/menu.ts` in tendao-lms, which decides what each role's
// menu holds. A box here must exist there.
export const platformMap: { group: string; boxes: MapBox[] }[] = [
  {
    group: 'People',
    boxes: [
      {
        name: 'Pupils and parents',
        body: 'One record for each pupil, linked to their parents, that every other part uses.',
        who: staff,
        href: '/platform',
      },
      {
        name: 'Staff',
        body: 'Teachers, bursars and administrators, and what each may do.',
        who: ['Head'],
      },
      {
        name: 'Admissions',
        body: 'Each applicant from first enquiry to first day, with the places left in each year.',
        who: ['Head'],
        href: '/platform/admissions',
      },
      {
        name: 'Spreadsheet import',
        body: 'Bring the whole roll in at once, and check it before anything is saved.',
        who: ['Head'],
        href: '/getting-started/pupil-roll',
      },
      {
        name: 'Health records',
        body: 'Allergies, conditions and clinic visits, open to the pupil’s own teachers and family.',
        who: school,
      },
    ],
  },
  {
    group: 'Teaching',
    boxes: [
      {
        name: 'Registers',
        body: 'Present or absent, from a phone, with or without a connection.',
        who: school,
        href: '/platform',
      },
      {
        name: 'Timetable',
        body: 'Each class’s week, with what is being taught in it.',
        who: school,
      },
      {
        name: 'Homework',
        body: 'Set it, open it on time, collect it and mark it.',
        who: school,
        href: '/for-teachers',
      },
      {
        name: 'Schemes of work',
        body: 'The term’s plan for each group, ticked off as it is taught.',
        who: school,
        href: '/for-teachers',
      },
      {
        name: 'Quizzes and question bank',
        body: 'A teacher’s own questions, kept and used again, with quizzes built from them.',
        who: ['Head', 'Teacher', 'Pupil'],
        optional: true,
      },
      {
        name: 'Drive',
        body: 'The school’s files, with each person seeing only the folders meant for them.',
        who: everyone,
      },
    ],
  },
  {
    group: 'Marks',
    boxes: [
      {
        name: 'Mark sheets',
        body: 'A class’s marks on one sheet, weighed into the term mark the way your school does it.',
        who: staff,
        href: '/platform/marks-and-reports',
      },
      {
        name: 'Report cards',
        body: 'Comments, averages, position and aggregate, as a print or a PDF.',
        who: school,
        href: '/platform/marks-and-reports',
      },
      {
        name: 'Pass rates',
        body: 'By subject and paper, and between two sets of the same subject.',
        who: staff,
        href: '/platform/marks-and-reports',
      },
      {
        name: 'Pupils at risk',
        body: 'Who is falling behind, and what the school did about it.',
        who: staff,
        href: '/platform/marks-and-reports',
      },
    ],
  },
  {
    group: 'Money',
    boxes: [
      {
        name: 'Fees and invoices',
        body: 'Fees for each year and term, and every invoice raised in one go.',
        who: office,
        href: '/platform/fees',
      },
      {
        name: 'Receipts',
        body: 'A numbered receipt for every payment, which the family can print too.',
        who: ['Head', 'Bursar', 'Parent', 'Pupil'],
        href: '/platform/fees',
      },
      {
        name: 'Sponsors',
        body: 'A sponsor is billed their share and the family the rest.',
        who: office,
        href: '/platform/fees',
      },
      {
        name: 'Spending and budget',
        body: 'What the school spends and owes, against what it planned to.',
        who: office,
        href: '/platform/fees',
      },
      {
        name: 'Petty cash',
        body: 'What went in, what came out, and what was counted in the tin.',
        who: office,
        href: '/platform/fees',
      },
    ],
  },
  {
    group: 'Boarding',
    boxes: [
      {
        name: 'Houses',
        body: 'Who sleeps where this term, and how many beds are left.',
        who: [...house, 'Parent', 'Pupil'],
        href: '/platform/boarding',
        optional: true,
      },
      {
        name: 'Roll call',
        body: 'Morning and evening, with or without a connection.',
        who: house,
        href: '/platform/boarding',
        optional: true,
      },
      {
        name: 'Leave',
        body: 'Asked for by a parent, decided by the house, and signed out and in.',
        who: [...house, 'Parent', 'Pupil'],
        href: '/platform/boarding',
        optional: true,
      },
      {
        name: 'Sick bay and duties',
        body: 'Who is unwell, who is on duty and who the prefects are.',
        who: house,
        href: '/platform/boarding',
        optional: true,
      },
    ],
  },
  {
    group: 'Families',
    boxes: [
      {
        name: 'The parent’s view',
        body: 'Each child’s work exactly as the child sees it.',
        who: ['Parent'],
        href: '/for-parents',
      },
      {
        name: 'Texts by SMS and WhatsApp',
        body: 'Short messages when work is marked, with the mark left out of them.',
        who: ['Head', 'Parent'],
        href: '/for-parents',
        optional: true,
      },
      {
        name: 'Fee statement',
        body: 'Every invoice and payment, and what is still owed.',
        who: ['Parent', 'Pupil'],
        href: '/platform/fees',
      },
    ],
  },
  {
    group: 'Learning',
    boxes: [
      {
        name: 'AI tutor, from Form 1',
        body: 'Coaches a pupil through each subject. Their teacher can read every conversation.',
        who: ['Head', 'Teacher', 'Pupil'],
        href: '/ai',
        optional: true,
      },
      {
        name: 'Ask Tendao',
        body: 'Questions about your classes, answered in plain words from your own records.',
        who: staff,
        href: '/ai',
        optional: true,
      },
      {
        name: 'Flashcards',
        body: 'Cards that come back just before they are forgotten.',
        who: ['Teacher', 'Parent', 'Pupil'],
        href: '/for-pupils',
      },
      {
        name: 'Study plan',
        body: 'The weeks before exams, laid out from the real dates.',
        who: ['Parent', 'Pupil'],
        href: '/for-pupils',
      },
    ],
  },
  {
    group: 'Under all of it',
    boxes: [
      {
        name: 'Works offline',
        body: 'Work done with no connection is kept on the device and sent later.',
        who: everyone,
        href: '/#no-signal',
      },
      {
        name: 'Each role sees its own part',
        body: 'A teacher sees their groups, a parent their children, a bursar the money.',
        who: everyone,
        href: '/trust',
      },
      {
        name: 'Activity log',
        body: 'Who changed a mark, a payment or a setting, and when.',
        who: ['Head'],
        href: '/trust',
      },
    ],
  },
];
