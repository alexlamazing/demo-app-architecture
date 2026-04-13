import { Greeting } from "../components/Greeting";
import { PlaceTemperature } from "../components/PlaceTemperature";

export function HomePage() {
  return (
    <main style={{ maxWidth: "600px", margin: "0 auto" }}>
      <h1 style={{ textAlign: "center" }}>打招呼神器</h1>
      
      <PlaceTemperature />

      <Greeting />
    </main>
  );
}
