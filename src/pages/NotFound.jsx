import { T } from "../theme";
import { Btn } from "../components/ui";

export default function NotFound() {
  return (
    <section style={{ padding: "8rem 8vw", maxWidth: 700, margin: "0 auto", textAlign: "center" }}>
      <div style={{ fontFamily: "Georgia, serif", fontSize: "4rem", color: T.teal, marginBottom: "1rem" }}>404</div>
      <h1 style={{ fontFamily: "Georgia, serif", color: T.white, fontSize: "1.8rem", marginBottom: "0.75rem", fontWeight: 600 }}>Page not found</h1>
      <p style={{ color: T.muted, marginBottom: "2rem" }}>The page you're looking for doesn't exist or has moved.</p>
      <Btn to="/" primary>Back to Home</Btn>
    </section>
  );
}
