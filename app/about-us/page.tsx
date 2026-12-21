import Link from 'next/link';
import { PageBanner } from '@/components/PageBanner';
import { photos } from '@/lib/media';

export const metadata = { title: 'About Us' };

export default function Page() {
  return (
    <>
      <PageBanner
        title="About Us"
        image={photos.controllerAddress}
        subtitle="Practical skills, opportunity and dignity."
      />
      <div className="container-wrap section-pad space-y-12 md:space-y-16">
        <section
          data-reveal
          className="grid items-center gap-6 lg:grid-cols-2 lg:gap-16"
        >
          <div>
            <p className="eyebrow text-leaf">
              Christopher Peter Jen Initiative
            </p>
            <h2 className="section-title mt-3">Our Foundation</h2>
            <div className="mt-5 space-y-4 leading-8 text-slate-700">
              <p>
                Christopher Peter Jen Initiative Skills Acquisition Foundation
                is a Nigerian nonprofit that promotes vocational education,
                entrepreneurship and sustainable community development.
              </p>
              <p>
                Christopher Peter Jen founded the organisation after supporting
                skills training and literacy classes at Billiri Medium Security
                Custodial Centre. There, learners practised trades in groups and
                completed literacy and trade assessments.
              </p>
              <p>
                That experience shaped our commitment to rehabilitation and
                economic opportunity. Today, we help young people and
                underserved communities access practical training so they can
                learn a trade and earn a living.
              </p>
            </div>
          </div>
          <img
            className="w-full rounded-2xl"
            src={photos.foundationGroup}
            width={1459}
            height={1078}
            alt="Controller Jen poses with a group outside a building."
          />
        </section>

        <section
          id="founder"
          data-reveal
          className="grid scroll-mt-28 items-center gap-6 md:grid-cols-[minmax(0,18rem)_1fr] md:gap-x-9 md:gap-y-5 md:rounded-3xl md:bg-cream md:p-8 lg:gap-x-16 lg:px-16 lg:py-10"
        >
          <div className="md:col-start-2 md:self-end">
            <p className="eyebrow text-leaf">Meet our founder</p>
            <h2 className="section-title mt-3">Christopher Peter Jen</h2>
          </div>
          <figure className="md:col-start-1 md:row-span-2 md:row-start-1">
            <img
              className="w-full rounded-2xl"
              src={photos.founderPortrait}
              width={1038}
              height={1536}
              alt="Formal portrait of Controller Christopher Peter Jen in uniform."
              loading="lazy"
            />
            <figcaption className="mt-3 text-xs leading-5 text-slate-600 md:text-center">
              Controller Christopher Peter Jen, Founder and Chairman.
            </figcaption>
          </figure>
          <div className="max-w-2xl md:col-start-2 md:self-start">
            <div className="space-y-4 leading-8 text-slate-700">
              <p>
                Christopher Peter Jen joined the Nigerian Correctional Service
                in 1991 and held operational and administrative posts across
                several state commands. In 2017, he became Officer in Charge at
                Billiri Medium Security Custodial Centre in Gombe State.
              </p>
              <p>
                The centre’s historical profile credits him with introducing
                skills training and literacy classes. His work at Billiri shaped
                the Foundation’s focus on helping people prepare for work and
                community life after custody.
              </p>
              <p>
                He holds a Higher National Diploma in Accounting and bachelor’s
                and master’s degrees in Public Administration from the
                University of Jos.
              </p>
            </div>
            <Link
              className="btn btn-gold mt-6"
              href="/our-programs#photo-code-initiative"
            >
              Explore the Billiri Archive →
            </Link>
          </div>
        </section>

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <section data-reveal className="border-t-4 border-gold pt-6">
            <h2 className="section-title">Our vision and mission</h2>
            <div className="mt-5 space-y-5 leading-8 text-slate-700">
              <p>
                <strong className="text-navy">Vision</strong> — A society where
                people have a fair chance to gain skills, earn a living and
                contribute to their communities.
              </p>
              <p>
                <strong className="text-navy">Mission</strong> — To make skills
                training more accessible, support entrepreneurship and develop
                programmes that improve livelihoods and reduce poverty.
              </p>
            </div>
          </section>
          <section data-reveal className="border-t-4 border-gold pt-6">
            <h2 className="section-title">How we work</h2>
            <div className="mt-5 space-y-5 leading-8 text-slate-700">
              <p>
                <strong className="text-navy">Dignity</strong> — We respect
                people’s ability to learn and build a different future.
              </p>
              <p>
                <strong className="text-navy">Practical learning</strong> — We
                focus on skills useful in work, business and community life.
              </p>
              <p>
                <strong className="text-navy">Accountability</strong> — We value
                responsible governance and clear communication.
              </p>
            </div>
            <Link className="btn btn-gold mt-6" href="/our-programs">
              Explore Our Initiatives →
            </Link>
          </section>
        </div>
      </div>
    </>
  );
}
