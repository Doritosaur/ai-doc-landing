import { memo, type FC } from "react";

interface SectionProps {
  children: React.ReactNode;
  classNames?: string;
}
const Section:FC<SectionProps> = memo(({ children, classNames = "" }) => {
  return (
    <section className={`px-8 sm:px-6 lg:px-8 ${classNames}`}>
      <div className="max-w-5xl mx-auto">
        {children}
      </div>
    </section>
  );
});

export default Section;