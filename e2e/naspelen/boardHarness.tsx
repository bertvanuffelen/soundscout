import { createRoot } from 'react-dom/client';
import { PresentationSurface } from '../../src/components/presentation/PresentationSurface';
import { buildCompositionData } from '../../src/utils/buildCompositionData';

export function mountBoard(): void {
  const host = document.createElement('div');
  document.body.appendChild(host);
  createRoot(host).render(
    <PresentationSurface mode="teacher-present" onClose={() => undefined}
      playlist={[{ id: 'a', student_name: 'Proef', composition_name: 'Kort', composition_data: buildCompositionData(), created_at: '2026-12-22T10:00:00Z' }]} />,
  );
}
