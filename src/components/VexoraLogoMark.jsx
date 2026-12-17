export default function VexoraLogoMark() {
  return (
    <svg
      className="w-8 h-8 shrink-0 transition-transform duration-300 group-hover:scale-105"
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Dark left arm */}
      <path
        d="M7 9H13.8L18.5 20.5L16.2 25.5L7 9Z"
        fill="#111827"
      />
      {/* Electric Blue dynamic right arm */}
      <path
        d="M23.8 20.5L33 9H26.2L20 22.4L18.3 26.2L16 32H19.5L23.8 20.5Z"
        fill="#2563EB"
      />
      {/* Overlapping Aura Ribbon */}
      <path
        d="M17.2 22.5L20.5 15.5L24.2 22.5L20 31L17.2 22.5Z"
        fill="#3B82F6"
        fillOpacity="0.85"
      />
    </svg>
  );
}
