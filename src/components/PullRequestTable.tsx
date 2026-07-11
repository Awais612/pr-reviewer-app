'use client';

import { Fragment, useState } from 'react';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import Collapse from '@mui/material/Collapse';
import IconButton from '@mui/material/IconButton';
import Chip from '@mui/material/Chip';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import type { PullRequest } from '@/types';
import { RiskChip } from './RiskChip';

const statusColor = {
  pending: 'default',
  analyzed: 'success',
  error: 'error',
} as const;

function Row({ pr }: { pr: PullRequest }) {
  const [open, setOpen] = useState(false);
  const expandable = Boolean(pr.riskSummary);

  return (
    <Fragment>
      <TableRow hover>
        <TableCell padding="checkbox">
          {expandable && (
            <IconButton
              size="small"
              aria-label="show risk summary"
              onClick={() => setOpen((o) => !o)}
            >
              {open ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
            </IconButton>
          )}
        </TableCell>
        <TableCell>#{pr.number}</TableCell>
        <TableCell sx={{ fontWeight: 500 }}>{pr.title}</TableCell>
        <TableCell>{pr.author}</TableCell>
        <TableCell>
          <Chip
            label={pr.status}
            size="small"
            color={statusColor[pr.status]}
            variant="outlined"
          />
        </TableCell>
        <TableCell>
          <RiskChip level={pr.riskLevel} />
        </TableCell>
        <TableCell align="right">{pr.riskScore ?? '—'}</TableCell>
      </TableRow>
      {expandable && (
        <TableRow>
          <TableCell
            colSpan={7}
            sx={{ py: 0, borderBottom: open ? undefined : 'none' }}
          >
            <Collapse in={open} timeout="auto" unmountOnExit>
              <p className="py-3 text-sm text-zinc-600 dark:text-zinc-400">
                {pr.riskSummary}
              </p>
            </Collapse>
          </TableCell>
        </TableRow>
      )}
    </Fragment>
  );
}

export function PullRequestTable({
  pullRequests,
}: {
  pullRequests: PullRequest[];
}) {
  if (pullRequests.length === 0) {
    return (
      <p className="text-sm text-zinc-500">
        No pull requests analyzed for this repository yet.
      </p>
    );
  }

  return (
    <TableContainer component={Paper} variant="outlined">
      <Table size="small">
        <TableHead>
          <TableRow>
            <TableCell padding="checkbox" />
            <TableCell>PR</TableCell>
            <TableCell>Title</TableCell>
            <TableCell>Author</TableCell>
            <TableCell>Status</TableCell>
            <TableCell>Risk</TableCell>
            <TableCell align="right">Score</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {pullRequests.map((pr) => (
            <Row key={pr.id} pr={pr} />
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
