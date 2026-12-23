/** Re-mounts on every page change, which plays the 0.3s dissolve from the Figma prototype. */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page">{children}</div>;
}
