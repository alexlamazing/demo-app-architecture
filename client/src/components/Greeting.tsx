import { FormEvent, useState } from "react";

const LANGUAGES = [
  { value: "en", label: "en" },
  { value: "es", label: "es" },
  { value: "fr", label: "fr" },
  { value: "zhHk", label: "zhHK" },
] as const;

type GreetOk = { message: string };
type GreetErr = { error_message: string };

export function Greeting() {
  const [name, setName] = useState("");
  const [language, setLanguage] = useState<string>(LANGUAGES[0].value);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setMessage(null);
    setError(null);

    const trimmed = name.trim();
    if (trimmed === "") {
      setError("Please enter a name.");
      return;
    }

    const params = new URLSearchParams({
      name: trimmed,
      language,
    });

    setLoading(true);
    try {
      const res = await fetch(`/api/greet?${params.toString()}`, {
        method: "GET",
        headers: {
          "Accept": "application/json",
        },
      });
      const data = (await res.json()) as GreetOk | GreetErr;
      if (!res.ok) {
        const msg =
          "error_message" in data ? data.error_message : res.statusText;
        setError(msg);
        return;
      }
      if ("message" in data) {
        setMessage(data.message);
      }
    } catch {
      setError("Failed to load greeting.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section>
      <form onSubmit={onSubmit}>
        <div style={{ display: "flex", gap: "40px", marginBottom: "20px" }}>
          <div>
          <label htmlFor="greeting-language" style={{ marginRight: "4px" }}>Language</label>
          <select
              id="greeting-language"
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              aria-label="Language"
          >
              {LANGUAGES.map(({ value, label }) => (
              <option key={value} value={value}>
                  {label}
              </option>
              ))}
          </select>
          </div>
          <div>
          <label htmlFor="greeting-name" style={{ marginRight: "4px" }}>Name</label>
          <input
              id="greeting-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoComplete="name"
              aria-label="Name"
          />
          </div>
        </div>
        <button type="submit" disabled={loading} style={{ cursor: "pointer" }}>
          {loading ? "Loading…" : "問候"}
        </button>
      </form>

      <div style={{ marginTop: "20px", border: "1px solid #ccc", padding: "10px" }}>
        {error && <p role="alert">{error}</p>}
        {!message && !error && <p>✨</p>}
        {message && !error && <p>✨ {message}</p>}
      </div>
      
    </section>
  );
}
