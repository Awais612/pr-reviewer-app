import Chip from '@mui/material/Chip';
import type { RiskLevel } from '@/types';

const config: Record<
  RiskLevel,
  { label: string; color: 'success' | 'warning' | 'error' }
> = {
  low: { label: 'Low', color: 'success' },
  medium: { label: 'Medium', color: 'warning' },
  high: { label: 'High', color: 'error' },
};

export function RiskChip({ level }: { level: RiskLevel | null }) {
  if (!level) {
    return <Chip label="—" size="small" variant="outlined" />;
  }
  const { label, color } = config[level];
  return <Chip label={label} color={color} size="small" />;
}
