import {
  Atom,
  Box,
  Brain,
  Clapperboard,
  Gamepad2,
  GitBranch,
  Github,
  Glasses,
  Linkedin,
  Mail,
  Monitor,
} from 'lucide-react';

export function UnityIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 2L20.5 6.8V16.8L12 21.6L3.5 16.8V6.8L12 2Z"
        stroke="#F8FBFF"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M12 2V11.8M12 11.8L20.5 16.8M12 11.8L3.5 16.8"
        stroke="#F8FBFF"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CSharpIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <polygon
        points="12,2 21,7 21,17 12,22 3,17 3,7"
        fill="#6D28D9"
        stroke="#A78BFA"
        strokeWidth="1.2"
      />
      <text
        x="12"
        y="15.2"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="9"
        fontWeight="700"
        fontFamily="Inter, sans-serif"
      >
        C#
      </text>
    </svg>
  );
}

export function VisualStudioIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M17.5 2.5L21.5 4.5V19.5L17.5 21.5L9 14L4.5 17.5L2.5 16.2V7.8L4.5 6.5L9 10L17.5 2.5Z" fill="#8B5CF6" />
      <path d="M17.5 7.5L11.8 12L17.5 16.5V7.5Z" fill="#3B0764" />
    </svg>
  );
}

export function ItchIoIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="2.5" y="4" width="19" height="16" rx="3.5" fill="#FA5C5C" />
      <circle cx="8.5" cy="11.5" r="1.4" fill="#FFFFFF" />
      <circle cx="15.5" cy="11.5" r="1.4" fill="#FFFFFF" />
      <path d="M7.5 15.5H16.5" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function AndroidIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M5 10.5C5 7.2 8.1 5 12 5C15.9 5 19 7.2 19 10.5V11.5H5V10.5Z"
        fill="#4ADE80"
      />
      <line x1="8.2" y1="3.2" x2="9.8" y2="5.6" stroke="#4ADE80" strokeWidth="1.6" strokeLinecap="round" />
      <line x1="15.8" y1="3.2" x2="14.2" y2="5.6" stroke="#4ADE80" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="9.2" cy="8.6" r="1" fill="#031026" />
      <circle cx="14.8" cy="8.6" r="1" fill="#031026" />
      <rect x="5" y="12.5" width="14" height="6.5" rx="2" fill="#4ADE80" />
    </svg>
  );
}

export function TechGlyph({ name, size = 22 }) {
  switch (name) {
    case 'unity':
      return <UnityIcon size={size} />;
    case 'csharp':
      return <CSharpIcon size={size} />;
    case 'visualstudio':
      return <VisualStudioIcon size={size} />;
    case 'gamedev':
      return <Box size={size} color="#38d9ff" />;
    case 'mechanics':
      return <Gamepad2 size={size} color="#60a5fa" />;
    case 'ai':
      return <Brain size={size} color="#38d9ff" />;
    case 'animation':
      return <Clapperboard size={size} color="#64e8ff" />;
    case 'physics':
      return <Atom size={size} color="#38d9ff" />;
    case 'arvr':
      return <Glasses size={size} color="#38d9ff" />;
    case 'git':
      return <GitBranch size={size} color="#f97316" />;
    case 'android':
      return <AndroidIcon size={size} />;
    case 'pc':
      return <Monitor size={size} color="#cfe0f5" />;
    default:
      return <Box size={size} color="#38d9ff" />;
  }
}

export function SocialGlyph({ id, size = 16 }) {
  switch (id) {
    case 'github':
      return <Github size={size} color="#f8fbff" />;
    case 'linkedin':
      return <Linkedin size={size} color="#38bdf8" />;
    case 'itchio':
      return <ItchIoIcon size={size} />;
    case 'email':
      return <Mail size={size} color="#c4d5ee" />;
    default:
      return null;
  }
}
