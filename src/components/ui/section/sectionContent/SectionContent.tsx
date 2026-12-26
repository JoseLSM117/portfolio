export const SectionContent = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <section
      className={`flex flex-col gap-2 p-4 md:p-8 text-[14px] text-[rgba(255,255,255,0.55)] ${className}`}
    >
      {children}
    </section>
  );
};
