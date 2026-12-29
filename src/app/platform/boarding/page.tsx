import AppPanel, { Chip, Row } from '@/components/fragments/AppPanel';
import Block, { Blocks } from '@/components/page/Block';
import Faqs from '@/components/page/Faqs';
import PageHero from '@/components/page/PageHero';
import PageShell from '@/components/page/PageShell';
import { pageMetadata } from '@/lib/page-metadata';

export const metadata = pageMetadata(
  '/platform/boarding',
  'Boarding houses, roll call and leave',
  'Houses, morning and evening roll call, weekend leave, sick bay, duties and the boarding fee for Zimbabwean boarding schools, in Tendao.'
);

export default function BoardingPage() {
  return (
    <PageShell>
      <PageHero
        title="Every boarder accounted for, morning and evening."
        visual={
          <AppPanel title="Evening roll call" meta="Nehanda House · Example">
            <Row
              label="Banda, Tanaka"
              value={<Chip tone="green">Present</Chip>}
            />
            <Row
              label="Moyo, Tariro"
              value={<Chip tone="sky">On leave until Sun</Chip>}
            />
            <Row
              label="Ncube, Thandeka"
              value={<Chip tone="green">Present</Chip>}
            />
            <Row
              label="Sibanda, Chiedza"
              value={<Chip tone="amber">Sick bay</Chip>}
            />
          </AppPanel>
        }
      >
        <p>
          A boarding school runs a second school after the last lesson. Tendao
          keeps who sleeps where, who is in tonight, and who went home with
          whom, beside the marks and the fees.
        </p>
      </PageHero>

      <Blocks>
        <Block title="Houses that never overfill.">
          <p>
            Give each house its number of beds and its staff. Place boarders for
            the term, and Tendao refuses one more than the house can sleep.
            Where each pupil stayed is kept, term by term.
          </p>
        </Block>

        <Block title="Roll call, with or without signal.">
          <p>
            House staff mark the morning and evening roll call from a phone. A
            boarder on approved leave shows as on leave, not as missing.
          </p>
          <p>
            No connection in the dormitory? It is saved on the phone and sent
            when there is one.
          </p>
        </Block>

        <Block
          title="Leave that starts with a parent and ends with a signature."
          visual={
            <AppPanel title="Weekend leave" meta="Tariro Moyo · Example">
              <Row label="Asked for by" value="Mrs Moyo" />
              <Row label="Approved by" value="House parent" />
              <Row label="Left" value="Fri 15:40, with T. Moyo" />
              <Row label="Back" value="Sun 16:55, with Mrs Moyo" strong />
            </AppPanel>
          }
        >
          <p>
            A parent asks from their phone and says who will collect. The house
            decides. Leaving and returning are each written down with the time
            and the adult, and the parent is told both times.
          </p>
        </Block>

        <Block title="Sick bay, incidents and who is on duty.">
          <p>
            Record who is in the sick bay, with their allergies shown beside
            them. Note an incident and what was done about it. Set the duty
            roster and name the house’s prefects.
          </p>
        </Block>

        <Block
          title="The boarding fee, on the same invoice."
          more={{ href: '/platform/fees', label: 'Fees and money' }}
        >
          <p>
            Boarders are charged the boarding fee with their tuition. Day pupils
            are not. The family sees one statement.
          </p>
        </Block>

        <Block title="Each house sees its own.">
          <p>
            A house’s roll, leave, incidents and sick bay are open to that
            house’s staff and the office. A teacher from another house sees none
            of it. A parent sees their own child’s house and leave.
          </p>
        </Block>
      </Blocks>

      <Faqs
        items={[
          {
            question: 'Can our matron use it?',
            answer: (
              <p>
                Yes. For now a matron signs in with a teacher account and is
                added to the staff of their house.
              </p>
            ),
          },
          {
            question: 'We are a day school. Will this get in the way?',
            answer: (
              <p>
                No. Boarding is off, and out of sight, until you turn it on.
              </p>
            ),
          },
          {
            question: 'Does it handle dining, laundry or pocket money?',
            answer: (
              <p>
                No. If your school needs one of those, tell us in your
                walkthrough.
              </p>
            ),
          },
        ]}
      />
    </PageShell>
  );
}
