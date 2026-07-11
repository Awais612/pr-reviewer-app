import Link from 'next/link';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import Chip from '@mui/material/Chip';
import Button from '@mui/material/Button';
import Tooltip from '@mui/material/Tooltip';
import { getRepos } from '@/lib/data';

const dateFmt = new Intl.DateTimeFormat('en', { dateStyle: 'medium' });

/** Connected repos overview. Rows link to the per-repo PR risk view. */
export default async function ReposPage() {
  const repos = await getRepos();

  return (
    <section>
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-lg font-medium">Repositories</h2>
        <Tooltip title="GitHub App install flow coming soon">
          <span>
            <Button variant="contained" disabled>
              Connect repo
            </Button>
          </span>
        </Tooltip>
      </div>
      <TableContainer component={Paper} variant="outlined">
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>Repository</TableCell>
              <TableCell>Provider</TableCell>
              <TableCell>Default branch</TableCell>
              <TableCell>Connected</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {repos.map((repo) => (
              <TableRow key={repo.id} hover>
                <TableCell>
                  <Link
                    href={`/repos/${repo.id}`}
                    className="font-medium hover:underline"
                  >
                    {repo.fullName}
                  </Link>
                </TableCell>
                <TableCell>
                  <Chip
                    label={
                      repo.provider === 'claude'
                        ? 'Claude (BYOK)'
                        : 'Ollama (local)'
                    }
                    size="small"
                    variant="outlined"
                  />
                </TableCell>
                <TableCell>{repo.defaultBranch}</TableCell>
                <TableCell>
                  {dateFmt.format(new Date(repo.connectedAt))}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </section>
  );
}
