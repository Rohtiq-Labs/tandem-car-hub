type SectionEyebrowProps = {
  children: string;
};

export const SectionEyebrow = ({ children }: SectionEyebrowProps) => (
  <div className="mb-5 flex items-center gap-3 font-ui text-[10px] font-semibold uppercase tracking-[0.3em] text-red before:block before:h-px before:w-6 before:bg-red">
    {children}
  </div>
);
