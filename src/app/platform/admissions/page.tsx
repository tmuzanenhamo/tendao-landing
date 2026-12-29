import AppPanel, { Chip, Row } from '@/components/fragments/AppPanel';
import Block, { Blocks } from '@/components/page/Block';
import Faqs from '@/components/page/Faqs';
import PageHero from '@/components/page/PageHero';
import PageShell from '@/components/page/PageShell';
import { pageMetadata } from '@/lib/page-metadata';

export const metadata = pageMetadata(
  '/platform/admissions',
  'Admissions, from enquiry to enrolment',
  'Follow each applicant from first enquiry to first day: stages, places for each year, documents and one-step enrolment for Zimbabwean schools.'
);

export default function AdmissionsPage() {
  return (
    <PageShell>
      <PageHero
        title="From first enquiry to first day."
        visual={
          <AppPanel title="Form 1 intake" meta="2027 · Example">
            <Row label="Enquiries" value="214" />
            <Row label="Applications" value="161" />
            <Row label="Offered a place" value="118" />
            <Row label="Enrolled" value="96 of 120 places" strong />
          </AppPanel>
        }
      >
        <p>
          Most schools keep enquiries in a notebook. Tendao follows each
          applicant, so you can see how many become pupils and where the others
          were lost.
        </p>
      </PageHero>

      <Blocks>
        <Block title="Write the enquiry down once.">
          <p>
            The child, the year they want, the parent’s number and how they
            heard of you. It stays with them all the way to enrolment, so nobody
            asks the family twice.
          </p>
        </Block>

        <Block
          title="Always know where each one stands."
          visual={
            <AppPanel title="Anesu Dziva" meta="Applying for Form 1 · Example">
              <Row label="Enquiry" value="3 Sep, Mrs Phiri" />
              <Row label="Application" value="17 Sep, Mrs Phiri" />
              <Row
                label="Offered a place"
                value={<Chip tone="green">2 Oct, the head</Chip>}
              />
            </AppPanel>
          }
        >
          <p>
            Enquiry, application, offered a place, enrolled. Every move keeps
            its date and who made it, including the ones who were declined or
            changed their minds.
          </p>
        </Block>

        <Block title="Places, year by year.">
          <p>
            Say how many places each year has, and see how many are offered and
            taken. The office can see at which stage applicants drop out.
          </p>
        </Block>

        <Block title="Their documents, kept private.">
          <p>
            Birth certificates, reports and transfer letters sit with the
            applicant, in a part of the school’s files only the office can open.
          </p>
        </Block>

        <Block title="Enrol without typing it all again.">
          <p>
            Choose a class, and the applicant becomes a pupil with a parent
            linked. If the parent already has a child at your school, Tendao
            links the parent you have instead of making a second one.
          </p>
        </Block>
      </Blocks>

      <Faqs
        items={[
          {
            question: 'Can parents apply online?',
            answer: (
              <p>
                Not yet. The office records each applicant, from a call, a visit
                or a paper form.
              </p>
            ),
          },
          {
            question: 'Do applicants show up on class lists?',
            answer: (
              <p>
                No. Until they are enrolled they are on no register, invoice or
                report.
              </p>
            ),
          },
        ]}
      />
    </PageShell>
  );
}
