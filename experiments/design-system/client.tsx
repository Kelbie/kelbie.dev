// The design system page: foundations, then every component grouped by what it does, with a
// contents list beside it (above it on narrow screens). Specimens use real Debug Cashu data, so
// each component is judged on the content it will carry.

import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { cn } from "@/lib/utils";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Actions, Data, Feedback, Inputs, Navigation, Overlays } from "./components";
import { Foundations } from "./foundations";
import { Site } from "./site";

const contents: { id: string; title: string; entries: [string, string][] }[] = [
  { id: "foundations", title: "Foundations", entries: [["colour", "Colour"], ["type", "Type"], ["spacing", "Spacing"], ["shape", "Shape and surfaces"], ["focus", "Focus and targets"], ["icons", "Icons"], ["layout", "Layout and layering"], ["formats", "Formats"], ["text", "Text and links"], ["frame", "Page frame"], ["motion", "Motion"]] },
  { id: "site", title: "Site patterns", entries: [["app-tile", "App tile"], ["tool-row", "Tools row"]] },
  { id: "actions", title: "Actions", entries: [["button", "Button"], ["copy-button", "Copy button"]] },
  { id: "inputs", title: "Inputs", entries: [["input", "Input and field"], ["textarea", "Textarea"], ["input-group", "Input group"], ["tags-input", "Tags input"], ["key-value", "Key-value"], ["select", "Select and combobox"], ["switch", "Checkbox, radio and switch"]] },
  { id: "navigation", title: "Navigation", entries: [["tabs", "Tabs"], ["toggle-group", "Toggle group"], ["accordion", "Accordion"]] },
  { id: "data", title: "Data", entries: [["data-list", "Data list"], ["table", "Table"], ["data-table", "Data table"], ["item", "Item"], ["badge", "Badge"], ["status", "Status"], ["hash", "Hash"], ["qr-code", "QR code"], ["relative-time", "Relative time"], ["code-block", "Code block"], ["json", "JSON view"]] },
  { id: "feedback", title: "Feedback", entries: [["alert", "Alert"], ["empty", "Empty"], ["loading", "Spinner and skeleton"], ["toast", "Toast"]] },
  { id: "overlays", title: "Overlays", entries: [["tooltip", "Tooltip and hover card"], ["menu", "Dropdown menu"], ["popover", "Popover"], ["confirm", "Confirm dialog"], ["dialog", "Dialog and sheet"]] },
];

/** The entry nearest the top of the screen, so the contents can show where you are. */
function useCurrent() {
  const [current, setCurrent] = useState("");
  useEffect(() => {
    const entries = [...document.querySelectorAll<HTMLElement>("article[id]")];
    const update = () => {
      // The entry whose heading has reached the top third of the screen.
      const passed = entries.filter((e) => e.getBoundingClientRect().top < innerHeight / 3);
      setCurrent(passed.at(-1)?.id ?? "");
    };
    update();
    addEventListener("scroll", update, { passive: true });
    return () => removeEventListener("scroll", update);
  }, []);
  return current;
}

function Contents() {
  const current = useCurrent();
  // Only the group you're in lists its entries, so the whole contents fits on one screen.
  const open = (g: (typeof contents)[number]) => g.entries.some(([id]) => id === current) || (!current && g.id === "foundations");
  return (
    <>
      <nav aria-label="Contents" className="sticky top-6 max-h-[calc(100vh-3rem)] overflow-y-auto pb-8 text-[13px] [mask-image:linear-gradient(to_bottom,black_calc(100%-40px),transparent)] max-lg:hidden">
        {contents.map((g) => (
          <div key={g.id} className="mb-5">
            <a href={`#${g.id}`} target="_self" className="mb-2 block text-[12px] tracking-[0.06em] text-muted-foreground uppercase hover:text-foreground">
              {g.title}
            </a>
            <ul hidden={!open(g)}>
              {g.entries.map(([id, title]) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    target="_self"
                    aria-current={id === current ? "location" : undefined}
                    className={cn("-mx-2.5 block rounded-lg px-2.5 py-1 text-text-2 hover:bg-pill-hover hover:text-foreground", id === current && "bg-pill-hover font-medium text-foreground")}
                  >
                    {title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
      <nav aria-label="Contents" className="sticky top-0 z-10 -mx-4 mb-8 flex gap-2 overflow-x-auto border-b bg-background px-4 py-2 [mask-image:linear-gradient(to_right,black_calc(100%-32px),transparent)] lg:hidden sm:-mx-6 sm:px-6">
        {contents.map((g) => (
          <a key={g.id} href={`#${g.id}`} target="_self" className="flex h-9 flex-none items-center rounded-full bg-pill px-3.5 text-[13px] shadow-[inset_0_0_0_1px_var(--pill-line)] hover:bg-pill-hover">
            {g.title}
          </a>
        ))}
      </nav>
    </>
  );
}

function App() {
  return (
    <TooltipProvider delayDuration={300}>
      <div className="grid grid-cols-[176px_minmax(0,1fr)] gap-14 max-lg:grid-cols-1 max-lg:gap-0">
        <Contents />
        <div>
          <Foundations />
          <Site />
          <Actions />
          <Inputs />
          <Navigation />
          <Data />
          <Feedback />
          <Overlays />
        </div>
      </div>
      <Toaster position="bottom-center" />
    </TooltipProvider>
  );
}

createRoot(document.getElementById("app")!).render(<App />);
