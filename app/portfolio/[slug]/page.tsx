import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { burn, Flame } from '@/components/Flame';
import StartSection from '@/components/StartSection';
import { projects } from '@/lib/work';

type Props = { params: Promise<{ slug: string }> };

const find = async (params: Props['params']) => {
  const { slug } = await params;
  return projects.find((p) => p.id === slug);
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await find(params);
  return p ? { title: `${p.name} | Kindling Digital`, description: p.about } : {};
}

export default async function ProjectPage({ params }: Props) {
  const p = await find(params);
  if (!p) notFound();

  return (
    <main id="main-content" tabIndex={-1} className="page">
      <section className="wrap project" style={burn(p.colors)}>
        <div className="project-words">
          <h1 className="title">{p.name}</h1>
          <p className="lede">{p.story}</p>
          <ul>
            {p.built.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <div className="btn-row">
            <a href={p.href} target="_blank" rel="noopener noreferrer" className="btn project-btn">Visit the site</a>
            <Link href="/portfolio" className="btn btn-line">All our work</Link>
          </div>
        </div>
        <div className="project-site">
          <Flame colors={p.colors} className="project-flame" />
          <div className="mat project-desktop">
            <Image src={p.image} alt={`The ${p.name} website`} fill sizes="(min-width: 1280px) 1200px, 94vw" quality={90} loading="eager" className="object-cover object-top" />
          </div>
          <div className="mat project-phone">
            <Image src={p.feature} alt={p.featureAlt} fill sizes="(min-width: 900px) 210px, 27vw" quality={90} loading="eager" className="object-cover object-top" />
          </div>
        </div>
        {p.more && (
          <div className="project-more">
            {p.more.map((m, i) => (
              <figure key={m.image}>
                <div className="mat">
                  <Image src={m.image} alt={m.alt} fill sizes={i === 0 ? '(min-width: 1280px) 1200px, 94vw' : '(min-width: 900px) 690px, 94vw'} quality={90} className={`object-cover ${m.phone ? 'project-more-wide' : ''}`} />
                  {m.phone && <Image src={m.phone} alt={m.alt} fill sizes="94vw" quality={90} className="object-cover project-more-tall" />}
                </div>
                <figcaption>{m.name}</figcaption>
              </figure>
            ))}
          </div>
        )}
      </section>

      <StartSection title="Want something like this?">
        Tell us how your business runs. We&apos;ll work out what to build and give you an estimate before any work starts.
      </StartSection>
    </main>
  );
}
