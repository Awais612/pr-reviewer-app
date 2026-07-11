import { SettingsForm } from '@/components/SettingsForm';

/** Provider selection, BYOK key entry, and enabled checks. Mock persist. */
export default function SettingsPage() {
  return (
    <section>
      <h2 className="mb-6 text-lg font-medium">Settings</h2>
      <SettingsForm />
    </section>
  );
}
