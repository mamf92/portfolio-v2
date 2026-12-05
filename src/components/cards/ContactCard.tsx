import { FaGithub, FaLinkedin, Mail } from '../icons.tsx';

type ContactCardProps = {
  heading: string;
  description: string;
  imageUrl?: string;
  imageAlt?: string;
  linkedinUrl: string;
  githubUrl: string;
  email: string;
};

export default function ContactCard({
  heading,
  description,
  imageUrl,
  imageAlt,
  linkedinUrl,
  githubUrl,
  email,
}: ContactCardProps) {
  const linkClass =
    'hover:text-funpink inline-flex items-center gap-3 font-semibold text-black transition-colors duration-300';

  return (
    <article className="grid items-center gap-8 bg-white md:grid-cols-2 lg:gap-16">
      <div className="aspect-square w-full max-w-md overflow-hidden rounded-lg md:max-w-none">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={imageAlt ?? heading}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="text-grey flex h-full w-full items-center justify-center rounded-lg border border-black text-sm font-semibold tracking-widest uppercase">
            Profile image
          </div>
        )}
      </div>

      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-4 text-black">
          <h3 className="text-2xl font-semibold md:text-3xl">{heading}</h3>
          <p className="text-darkgrey text-base leading-7">{description}</p>
        </div>

        <address className="flex flex-col gap-4 not-italic">
          <a href={`mailto:${email}`} className={linkClass}>
            <Mail className="text-funpink h-6 w-6" aria-hidden="true" />
            <span className="break-all">{email}</span>
          </a>
          <a
            href={linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className={linkClass}
          >
            <FaLinkedin className="text-funpink h-6 w-6" aria-hidden="true" />
            LinkedIn
          </a>
          <a
            href={githubUrl}
            target="_blank"
            rel="noreferrer"
            className={linkClass}
          >
            <FaGithub className="text-funpink h-6 w-6" aria-hidden="true" />
            GitHub
          </a>
        </address>
      </div>
    </article>
  );
}
