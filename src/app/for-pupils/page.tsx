import Image from 'next/image';
import AppPanel, { Chip, Row } from '@/components/fragments/AppPanel';
import Bubble from '@/components/fragments/Bubble';
import Block, { Blocks } from '@/components/page/Block';
import Faqs from '@/components/page/Faqs';
import PageHero from '@/components/page/PageHero';
import PageShell from '@/components/page/PageShell';
import Film from '@/components/video/Film';
import { videos } from '@/content/videos';
import { pageMetadata } from '@/lib/page-metadata';

export const metadata = pageMetadata(
  '/for-pupils',
  'Revise, plan and get unstuck',
  'A tutor for each subject from Form 1, flashcards that come back before they are forgotten, a study plan built from real exam dates, and quizzes from your own teacher.'
);

export default function PupilsPage() {
  return (
    <PageShell>
      <PageHero
        title="Get unstuck tonight, not at the next lesson."
        visual={
          <div className="flex items-end gap-6">
            <Image
              src="/people/lower-6-girl.webp"
              alt="A Lower 6 student in school uniform"
              width={412}
              height={1300}
              className="h-64 w-auto shrink-0"
            />
            <AppPanel
              title="Due today"
              meta="Example"
              className="mb-2 w-full max-w-[15rem]"
            >
              <Row label="Biology cards" value="12" />
              <Row label="History cards" value="7" />
              <Row label="Plan" value="Algebra, 40 min" />
            </AppPanel>
          </div>
        }
      >
        <p>
          The hard part of homework comes at eight in the evening, when the
          teacher has gone home. Ask, practise, plan and test yourself, in the
          same place your work is set.
        </p>
      </PageHero>

      <Blocks>
        <Block
          title="Ask."
          visual={
            <AppPanel
              title="Mathematics tutor"
              notice="Your teacher and the school’s administrators can read these conversations."
            >
              <div className="space-y-2">
                <p className="ml-auto w-fit">
                  <Chip tone="sky">Photo of my working</Chip>
                </p>
                <Bubble who="Pupil" asking delay={300}>
                  Why is my answer negative?
                </Bubble>
                <Bubble who="Tutor" asking={false} delay={1200}>
                  Look at line 2. What happens to the sign when you multiply two
                  negatives?
                </Bubble>
              </div>
            </AppPanel>
          }
          more={{ href: '/ai', label: 'How the tutor works, and its limits' }}
        >
          <p>
            From Form 1, a tutor for each subject that knows what your class is
            covering this term. Type a question or send a photo of your working.
            It coaches you to the answer. It is told not to do your homework for
            you.
          </p>
        </Block>

        <Block
          title="Stuck halfway? Send a photo."
          visual={<Film video={videos.photoOfWorking} />}
        >
          <p>
            Watch a pupil stop in the middle of a quadratic equation, photograph
            the page and ask what to do next.
          </p>
          <p>
            The tutor reads the working, says what is right so far and asks a
            question that leads to the next line.
          </p>
        </Block>

        <Block
          title="Practise."
          visual={
            <AppPanel title="Photosynthesis" meta="Card 4 of 12 · Example">
              <p className="py-4 text-center text-base font-medium">
                Which gas does a leaf take in?
              </p>
              <Row label="Right" value="Back in 4 days" />
              <Row label="Wrong" value="Back tomorrow" />
            </AppPanel>
          }
        >
          <p>
            Flashcards that come back just before you would forget them. Get one
            wrong and it is back tomorrow. Keep getting it right and it waits 2
            days, then 4, 7, 14 and 30.
          </p>
          <p>
            Make your own from your notes, or use a set your teacher has shared
            with the class.
          </p>
        </Block>

        <Block title="Plan.">
          <p>
            Tendao lays out the weeks ahead from your real exam dates and the
            work you have due. Move things around, mark the days you cannot
            study, and tick off what you finish.
          </p>
        </Block>

        <Block title="Test.">
          <p>
            Take quizzes set by your own teacher, on what your class has
            actually been taught, and see what to go back to.
          </p>
        </Block>

        <Block title="Keep going when the data runs out.">
          <p>
            Your cards, your plan and handing in work do not need a connection.
            What you do is kept on your device and sent when you are back
            online. Asking the tutor does need one.
          </p>
        </Block>

        <Block
          title="And for the parent asking how it is going."
          more={{ href: '/for-parents', label: 'Tendao for parents' }}
        >
          <p>
            Parents see each child’s work, marks and report cards, and whether
            they revised this week. They do not see what is on the cards or what
            was asked of the tutor.
          </p>
        </Block>
      </Blocks>

      <Faqs
        title="Questions about studying with Tendao"
        items={[
          {
            question: 'What works if my school has not switched the AI on?',
            answer: (
              <p>
                Everything here but the tutor, and having cards drafted for you
                from your notes. Cards you write yourself, cards from your
                teacher and the plan need no AI. Quizzes need none either, but
                your school chooses whether to use them.
              </p>
            ),
          },
          {
            question: 'Is this for primary pupils too?',
            answer: (
              <p>
                Flashcards, the plan and their teacher’s quizzes are. The tutor
                is for Form 1 to Upper 6 only.
              </p>
            ),
          },
          {
            question: 'Are there video lessons or past papers?',
            answer: (
              <p>
                Tendao does not come with a library of its own. Your teachers
                can attach videos, notes and papers to the work they set.
              </p>
            ),
          },
        ]}
      />
    </PageShell>
  );
}
