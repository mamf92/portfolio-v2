import { ArrowDown } from '../icons.tsx';

type AboutCardProps = {
  heading: string;
  description: string;
};

export default function AboutCard({ heading, description }: AboutCardProps) {
  return (
    <div className="flex flex-col gap-12">
      <div className="flex flex-col gap-6 text-black">
        <h1
          id="about-heading"
          className="text-4xl leading-tight font-bold sm:text-5xl"
        >
          {heading}
        </h1>
        <p className="text-darkgrey max-w-2xl text-lg leading-8 sm:text-xl sm:leading-9">
          {description}
        </p>
      </div>

      <div className="flex flex-wrap gap-4">
        <a
          href="#featured"
          className="bg-funpink hover:bg-pinkdark inline-flex items-center justify-center gap-2 rounded-md px-5 py-3 font-semibold text-white transition-colors duration-300"
        >
          See my work
          <ArrowDown className="h-4 w-4" aria-hidden="true" />
        </a>
        <a
          href="#contact"
          className="inline-flex items-center justify-center gap-2 rounded-md border border-black px-5 py-3 font-semibold text-black transition-colors duration-300 hover:bg-black hover:text-white"
        >
          Get in touch
          <ArrowDown className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
