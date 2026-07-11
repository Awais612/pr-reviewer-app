import Chip from '@mui/material/Chip';
import type { ChangelogCategory } from '@/types';

const config: Record<
  ChangelogCategory,
  { label: string; color: 'primary' | 'success' | 'default' | 'error' }
> = {
  feature: { label: 'Feature', color: 'primary' },
  fix: { label: 'Fix', color: 'success' },
  chore: { label: 'Chore', color: 'default' },
  breaking: { label: 'Breaking', color: 'error' },
};

export function CategoryChip({ category }: { category: ChangelogCategory }) {
  const { label, color } = config[category];
  return <Chip label={label} color={color} size="small" variant="outlined" />;
}
