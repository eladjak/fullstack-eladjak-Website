import { Linkedin } from 'lucide-react';
import { SIPURAI_LINKEDIN_URL } from '@/lib/sipurai';

export function ProjectLinkedInLink({ projectId }: { projectId: string }) {
  if (projectId !== 'ey-ai-kids') return null;

  return (
    <a
      href={SIPURAI_LINKEDIN_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Sipurai on LinkedIn"
      className="inline-flex min-h-11 items-center gap-1.5 rounded text-sm text-muted-foreground hover:text-foreground transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <Linkedin className="h-4 w-4" aria-hidden="true" />
      <span>LinkedIn</span>
    </a>
  );
}
