'use client';

import { useState } from 'react';
import Paper from '@mui/material/Paper';
import TextField from '@mui/material/TextField';
import MenuItem from '@mui/material/MenuItem';
import Switch from '@mui/material/Switch';
import FormControlLabel from '@mui/material/FormControlLabel';
import Button from '@mui/material/Button';
import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';

const CHECKS = [
  { key: 'diffSize', label: 'Large diff size' },
  {
    key: 'criticalPaths',
    label: 'Critical paths touched (config / auth / migrations)',
  },
  { key: 'missingTests', label: 'Missing tests' },
  { key: 'missingDescription', label: 'Missing PR description' },
  { key: 'conventionDrift', label: 'Convention drift (LLM)' },
] as const;

type CheckKey = (typeof CHECKS)[number]['key'];

/**
 * Settings form. Persistence is mocked until per-repo settings land in
 * Supabase — "Save" validates and confirms locally.
 */
export function SettingsForm() {
  const [provider, setProvider] = useState<'ollama' | 'claude'>('ollama');
  const [apiKey, setApiKey] = useState('');
  const [keyError, setKeyError] = useState<string | null>(null);
  const [checks, setChecks] = useState<Record<CheckKey, boolean>>({
    diffSize: true,
    criticalPaths: true,
    missingTests: true,
    missingDescription: true,
    conventionDrift: true,
  });
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    if (provider === 'claude' && apiKey.trim() === '') {
      setKeyError('An Anthropic API key is required when using Claude.');
      return;
    }
    setKeyError(null);
    setSaved(true);
  };

  return (
    <Paper variant="outlined" sx={{ p: 3, maxWidth: 560 }}>
      <div className="flex flex-col gap-5">
        <TextField
          select
          label="LLM provider"
          value={provider}
          onChange={(e) => setProvider(e.target.value as 'ollama' | 'claude')}
          helperText="Ollama runs locally for dev/dogfooding; Claude uses your own API key."
          size="small"
        >
          <MenuItem value="ollama">Ollama (local)</MenuItem>
          <MenuItem value="claude">Claude API (bring your own key)</MenuItem>
        </TextField>

        {provider === 'claude' && (
          <TextField
            label="Anthropic API key"
            type="password"
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
            error={Boolean(keyError)}
            helperText={
              keyError ?? 'Stored per repo; usage is billed to your key.'
            }
            size="small"
            autoComplete="off"
          />
        )}

        <fieldset>
          <legend className="mb-1 text-sm font-medium">Enabled checks</legend>
          <div className="flex flex-col">
            {CHECKS.map(({ key, label }) => (
              <FormControlLabel
                key={key}
                control={
                  <Switch
                    size="small"
                    checked={checks[key]}
                    onChange={(e) =>
                      setChecks((c) => ({ ...c, [key]: e.target.checked }))
                    }
                  />
                }
                label={<span className="text-sm">{label}</span>}
              />
            ))}
          </div>
        </fieldset>

        <div>
          <Button variant="contained" onClick={handleSave}>
            Save settings
          </Button>
        </div>
      </div>

      <Snackbar
        open={saved}
        autoHideDuration={3000}
        onClose={() => setSaved(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          severity="success"
          variant="filled"
          onClose={() => setSaved(false)}
        >
          Settings saved (mock — persistence lands with the Supabase schema).
        </Alert>
      </Snackbar>
    </Paper>
  );
}
