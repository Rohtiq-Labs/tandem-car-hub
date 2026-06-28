type CeramicSphereProps = {
  size: number;
  top: string;
  left: string;
  className?: string;
};

export const CeramicSphere = ({
  size,
  top,
  left,
  className = "",
}: CeramicSphereProps) => (
  <div
    className={`ceramic-sphere ${className}`}
    style={{ width: size, height: size, top, left }}
  />
);
