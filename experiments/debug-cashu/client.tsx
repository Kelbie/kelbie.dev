// Starts the inspector in the browser. The start screen was drawn at build, so a plain visit
// takes it over as it stands; a link with something in its hash draws the report instead.

import { createRoot, hydrateRoot } from "react-dom/client";
import { App, fromHash } from "./app";

const el = document.getElementById("app")!;
const initial = fromHash();
if (initial) createRoot(el).render(<App initial={initial} />);
else hydrateRoot(el, <App />);
