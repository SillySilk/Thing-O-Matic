import type { ContentPosition } from '../types/scenes';

/**
 * Convert a ContentPosition value to CSS flexbox alignment styles.
 * Used by scene components to position their content within the frame.
 */
export function getContentPositionStyles(position?: ContentPosition): React.CSSProperties {
  const pos = position ?? 'center';

  const [vertical, horizontal] = pos === 'center'
    ? ['center', 'center']
    : pos.split('-') as [string, string];

  const justifyContent =
    vertical === 'top' ? 'flex-start' :
    vertical === 'bottom' ? 'flex-end' : 'center';

  const alignItems =
    horizontal === 'left' ? 'flex-start' :
    horizontal === 'right' ? 'flex-end' : 'center';

  return { justifyContent, alignItems };
}
