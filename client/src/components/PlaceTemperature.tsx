import { useEffect, useState } from "react";

type TemperatureOk = { temperature: number };
type TemperatureErr = { error_message: string };

type PlaceTemperatureProps = {
  place?: string;
};

export function PlaceTemperature({ place = "沙田" }: PlaceTemperatureProps) {
  const [temperature, setTemperature] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const params = new URLSearchParams({ place });

    setLoading(true);
    setError(null);

    fetch(`/api/temperature?${params.toString()}`, {
        method: "GET",
        headers: {
          "Accept": "application/json",
        },
      })
      .then(async (res) => {
        const data = (await res.json()) as TemperatureOk | TemperatureErr;
        if (!res.ok) {
          const msg =
            "error_message" in data ? data.error_message : res.statusText;
          throw new Error(msg);
        }
        if ("temperature" in data && !cancelled) {
          setTemperature(data.temperature);
        }
      })
      .catch((e) => {
        if (!cancelled) {
          setTemperature(null);
          setError(
            e instanceof Error ? e.message : "Failed to load temperature"
          );
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [place]);

  return (
    <p style={{ textAlign: "right" }}>
      {loading && "Loading…"}
      {!loading && error && <span>{error}</span>}
      {!loading && !error && temperature !== null && (
        <>
          現時氣溫: {temperature}°C.
        </>
      )}
    </p>
  );
}
