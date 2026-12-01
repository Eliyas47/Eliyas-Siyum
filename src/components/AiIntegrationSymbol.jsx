/**
 * Restrained geometric AI integration emblem (neural/API nodes + 4-point AI spark)
 * styled for editorial backgrounds without glow, gradients, or neon effects.
 */
export const AiIntegrationWatermark = ({ className = "" }) => (
  <svg
    viewBox="0 0 240 240"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={className}
  >
    {/* Outer orbital ring */}
    <circle
      cx="120"
      cy="120"
      r="92"
      stroke="currentColor"
      strokeWidth="1"
      strokeDasharray="4 6"
    />
    <circle
      cx="120"
      cy="120"
      r="60"
      stroke="currentColor"
      strokeWidth="1"
    />

    {/* Integration links between outer API nodes and center */}
    <line x1="120" y1="28" x2="120" y2="60" stroke="currentColor" strokeWidth="1.2" />
    <line x1="120" y1="180" x2="120" y2="212" stroke="currentColor" strokeWidth="1.2" />
    <line x1="28" y1="120" x2="60" y2="120" stroke="currentColor" strokeWidth="1.2" />
    <line x1="180" y1="120" x2="212" y2="120" stroke="currentColor" strokeWidth="1.2" />

    <line x1="55" y1="55" x2="78" y2="78" stroke="currentColor" strokeWidth="1.1" />
    <line x1="185" y1="55" x2="162" y2="78" stroke="currentColor" strokeWidth="1.1" />
    <line x1="55" y1="185" x2="78" y2="162" stroke="currentColor" strokeWidth="1.1" />
    <line x1="185" y1="185" x2="162" y2="162" stroke="currentColor" strokeWidth="1.1" />

    {/* Cross-connections forming a subtle neural mesh */}
    <path
      d="M120 28 L185 55 L212 120 L185 185 L120 212 L55 185 L28 120 L55 55 Z"
      stroke="currentColor"
      strokeWidth="0.9"
    />

    {/* Endpoint nodes */}
    <circle cx="120" cy="28" r="4.5" fill="var(--color-accent)" />
    <circle cx="212" cy="120" r="4.5" fill="currentColor" />
    <circle cx="120" cy="212" r="4.5" fill="currentColor" />
    <circle cx="28" cy="120" r="4.5" fill="var(--color-accent)" />

    <circle cx="55" cy="55" r="3.5" fill="currentColor" />
    <circle cx="185" cy="55" r="3.5" fill="currentColor" />
    <circle cx="55" cy="185" r="3.5" fill="currentColor" />
    <circle cx="185" cy="185" r="3.5" fill="currentColor" />

    {/* Central 4-point AI spark */}
    <path
      d="M120 82 C122 104, 136 118, 158 120 C136 122, 122 136, 120 158 C118 136, 104 122, 82 120 C104 118, 118 104, 120 82 Z"
      stroke="var(--color-accent)"
      strokeWidth="1.75"
      fill="var(--color-accent)"
      fillOpacity="0.18"
    />
    <circle cx="120" cy="120" r="3.5" fill="var(--color-accent)" />
  </svg>
);

export default AiIntegrationWatermark;

