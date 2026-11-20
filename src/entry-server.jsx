import { renderToString } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import App from "./App";

// Used by scripts/prerender.mjs to emit static HTML per route.
// basename must match the client's BrowserRouter so Link hrefs hydrate cleanly.
export function render(url) {
  return renderToString(
    <MemoryRouter initialEntries={[`/portfolio${url === "/" ? "/" : url + "/"}`]} basename="/portfolio">
      <App />
    </MemoryRouter>
  );
}
