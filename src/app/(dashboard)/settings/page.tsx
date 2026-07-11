/**
 * Per-repo settings: enabled checks, notifications, LLM provider selection
 * (local Ollama / Claude), and BYOK key entry. UI to be built in Weekend 4.
 */
export default function SettingsPage() {
  return (
    <section>
      <h2 className="text-lg font-medium">Settings</h2>
      <p className="mt-2 text-sm text-gray-500">
        Provider selection, enabled checks, and BYOK key entry will live here.
      </p>
    </section>
  );
}
