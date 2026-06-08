/**
 * AuroraBackground — soft animated color blobs behind everything.
 * Gives the deep navy base "depth" so it never reads as flat black.
 */
export default function AuroraBackground() {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none" aria-hidden>
      <div
        className="aurora-blob animate-aurora"
        style={{ top: "-10%", left: "10%", width: 520, height: 520, background: "rgba(34,211,238,0.16)" }}
      />
      <div
        className="aurora-blob animate-aurora"
        style={{ top: "30%", right: "-5%", width: 480, height: 480, background: "rgba(167,139,250,0.15)", animationDelay: "-6s" }}
      />
      <div
        className="aurora-blob animate-aurora"
        style={{ bottom: "-10%", left: "30%", width: 560, height: 420, background: "rgba(251,113,133,0.10)", animationDelay: "-12s" }}
      />
    </div>
  );
}
