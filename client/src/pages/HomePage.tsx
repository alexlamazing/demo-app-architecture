import { Greeting } from "../components/Greeting";
import { PlaceTemperature } from "../components/PlaceTemperature";

export function HomePage() {
  return (
    <main style={{ maxWidth: "600px", margin: "0 auto" }}>
      <div style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between"
      }}>
        <h1>羽田機場自助入境</h1>
        <PlaceTemperature />
      </div>

      <Greeting />
    </main>
  );
}
