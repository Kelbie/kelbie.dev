// Every component, grouped by what it does, each with its variants and states shown on real
// Debug Cashu content, and when to use it.

import { ArrowUpRight, Check, ChevronsUpDown, ClipboardPaste, Copy, Plus, Settings2, Ellipsis, ExternalLink, Inbox, Search, X } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { CodeBlock } from "@/components/code-block";
import { DataTable, type ColumnDef } from "@/components/data-table";
import { QrCode } from "@/components/qr-code";
import { Hash } from "@/components/hash";
import { KeyValue, KeyValueAdd, KeyValueItem, KeyValueKeyInput, KeyValueList, KeyValueRemove, KeyValueValueInput } from "@/components/ui/key-value";
import { RelativeTimeCard } from "@/components/ui/relative-time-card";
import { TagsInput, TagsInputInput, TagsInputItem, TagsInputList } from "@/components/ui/tags-input";
import { CopyButton } from "@/components/copy-button";
import { DataList, DataListItem } from "@/components/data-list";
import { StatusList, StatusMark, StatusText } from "@/components/status";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty";
import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card";
import { Input } from "@/components/ui/input";
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput, InputGroupText, InputGroupTextarea } from "@/components/ui/input-group";
import { Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemSeparator, ItemTitle } from "@/components/ui/item";
import { JsonView } from "@/components/ui/json-view";
import { Kbd, KbdGroup } from "@/components/ui/kbd";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Spinner } from "@/components/ui/spinner";
import { Switch } from "@/components/ui/switch";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { examples } from "../debug-cashu/examples";
import type { Report } from "../debug-cashu/inspect";
import { inspectors } from "../debug-cashu/inspectors";
import { Entry, Example, Group, Keys, Specimen, Specimens, Usage } from "./doc";

const decode = (value: string): Report => inspectors.find((i) => i.detect(value))!.inspect(value);
const linkValue = examples[0]!.value;
const invoiceValue = examples[1]!.value;
const link = decode(linkValue);
const invoice = decode(invoiceValue);
const text = (html: string) => new DOMParser().parseFromString(html, "text/html").body.textContent ?? "";
const invoiceRows = invoice.sections.find((s) => s.rows?.length)!.rows!;

type Tool = { name: string; description: string; year: number; url: string; meta: string };
const tools: Tool[] = JSON.parse(document.getElementById("site-tools")?.textContent ?? "[]");
const toolColumns: ColumnDef<Tool>[] = [
  { accessorKey: "name", header: "Name", cell: ({ row }) => <a href={row.original.url} className="font-medium underline decoration-muted-ink underline-offset-3 hover:decoration-foreground">{row.original.name}</a> },
  { accessorKey: "description", header: "What it does", enableSorting: false, cell: ({ getValue }) => <span className="text-text-2">{getValue<string>()}</span> },
  { accessorKey: "meta", header: "Where", cell: ({ getValue }) => <span className="text-muted-foreground max-sm:hidden">{getValue<string>()}</span> },
  { accessorKey: "year", header: "Year", meta: { align: "right" } },
];

export function Actions() {
  return (
    <Group id="actions" title="Actions" intro="Buttons are pills. One ink primary per group; everything else is the hairline pill, or a ghost when it lives inside something.">
      <Entry id="button" props={[["variant", "solid | pill | ghost | link | destructive", "pill"], ["size", "sm | default | lg | icon-sm | icon | icon-lg", "default"], ["asChild", "boolean", "false"]]} title="Button" source="@/components/ui/button" summary="Starts an action. The label says what happens, in a verb or two." code={`import { Button } from "@/components/ui/button";

<Button variant="solid"><ClipboardPaste /> Paste</Button>
<Button>Clear</Button>
<Button size="icon" aria-label="Search"><Search /></Button>
<Button disabled><Spinner /> Checking</Button>`}>
        <Example title="Variants">
          <Specimens>
            <Specimen label="solid">
              <Button variant="solid">Paste</Button>
            </Specimen>
            <Specimen label="pill (default)">
              <Button>Clear</Button>
            </Specimen>
            <Specimen label="ghost">
              <Button variant="ghost">Cancel</Button>
            </Specimen>
            <Specimen label="link">
              <Button variant="link">Read the spec</Button>
            </Specimen>
            <Specimen label="destructive">
              <Button variant="destructive">Delete key</Button>
            </Specimen>
          </Specimens>
        </Example>
        <Example title="Sizes and icons: visual heights; every target is at least 44px on touch">
          <Specimens className="items-center">
            <Specimen label="sm · 28, 36 on touch">
              <Button size="sm">Copy</Button>
            </Specimen>
            <Specimen label="default · 36, 44 on touch">
              <Button>Copy</Button>
            </Specimen>
            <Specimen label="lg · 44">
              <Button size="lg">Copy</Button>
            </Specimen>
            <Specimen label="leading icon">
              <Button variant="solid">
                <ClipboardPaste /> Paste
              </Button>
            </Specimen>
            <Specimen label="icon">
              <Button size="icon" aria-label="Search">
                <Search />
              </Button>
            </Specimen>
          </Specimens>
        </Example>
        <Example title="States">
          <Specimens>
            <Specimen label="rest">
              <Button>Clear</Button>
            </Specimen>
            <Specimen label="hover">
              <Button className="bg-pill-hover shadow-[inset_0_0_0_1px_var(--muted-ink)]">Clear</Button>
            </Specimen>
            <Specimen label="pressed">
              <Button className="scale-[0.97] bg-pill-press">Clear</Button>
            </Specimen>
            <Specimen label="focus-visible">
              <Button className="outline-2 outline-offset-2 outline-foreground">Clear</Button>
            </Specimen>
            <Specimen label="disabled">
              <Button disabled>Clear</Button>
            </Specimen>
            <Specimen label="busy">
              <Button disabled>
                <Spinner /> Checking
              </Button>
            </Specimen>
          </Specimens>
          <Specimens className="mt-6 border-t pt-6">
            <Specimen label="solid · rest">
              <Button variant="solid">Paste</Button>
            </Specimen>
            <Specimen label="solid · hover">
              <Button variant="solid" className="opacity-88">
                Paste
              </Button>
            </Specimen>
            <Specimen label="solid · pressed">
              <Button variant="solid" className="scale-[0.97] bg-primary-press">
                Paste
              </Button>
            </Specimen>
            <Specimen label="solid · focus-visible">
              <Button variant="solid" className="outline-2 outline-offset-2 outline-foreground">
                Paste
              </Button>
            </Specimen>
            <Specimen label="solid · disabled">
              <Button variant="solid" disabled>
                Paste
              </Button>
            </Specimen>
          </Specimens>
        </Example>
        <Usage
          use={[<><code>solid</code> for the one action the group exists for.</>, <><code>pill</code> for the rest; <code>ghost</code> inside rows, toolbars and fields.</>, "A spinner and a present-tense label while it works."]}
          avoid={["Two solids side by side.", <><code>link</code> for actions that change something.</>, <><code>destructive</code> without a confirm when it can't be undone.</>]}
        />
      </Entry>

      <Entry id="copy-button" props={[["value", "string"], ["what", "string: \"invoice\" → \"Copy invoice\""], ["icon", "boolean", "false"], ["quiet", "boolean: no hairline, inside rows", "false"]]} title="Copy button" source="@/components/copy-button" summary="Copies a value and says so for a moment. As a pill it names what it copies; as an icon it carries a tooltip." code={`import { CopyButton } from "@/components/copy-button";

<CopyButton value={invoice}>Copy invoice</CopyButton>
<CopyButton icon value={invoice} what="invoice" />
<CopyButton icon quiet value={hash} />  {/* inside a row or block */}`}>
        <Example title="Forms">
          <Specimens>
            <Specimen label="pill">
              <CopyButton value={invoiceValue}>Copy invoice</CopyButton>
            </Specimen>
            <Specimen label="icon">
              <CopyButton icon value={invoiceValue} what="invoice" />
            </Specimen>
            <Specimen label="copied">
              <Button>
                <Check className="text-pass" /> Copied
              </Button>
            </Specimen>
            <Specimen label="with more formats">
              <ButtonGroup>
                <CopyButton value={invoiceValue}>Copy invoice</CopyButton>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button size="icon" aria-label="More copy formats" data-capture-open="menu">
                      <Ellipsis />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-52">
                    <DropdownMenuLabel>Copy as</DropdownMenuLabel>
                    <DropdownMenuItem onSelect={() => toast("Copied the Lightning link")}>Lightning link</DropdownMenuItem>
                    <DropdownMenuItem onSelect={() => toast("Copied a link to this page")}>Link to this page</DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onSelect={() => toast("Copied the decoded JSON")}>Decoded JSON</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </ButtonGroup>
            </Specimen>
          </Specimens>
        </Example>
        <Usage use={["Any value someone will paste elsewhere: invoices, hashes, keys, URLs."]} avoid={["A toast as well: the button's own Copied is the confirmation."]} />
      </Entry>
    </Group>
  );
}

function MintList() {
  const [mints, setMints] = useState(["mint.minibits.cash", "mint.coinos.io"]);
  return (
    <Field>
      <FieldLabel>Mints</FieldLabel>
      <TagsInput value={mints} onValueChange={setMints} editable aria-label="Mints">
        <TagsInputList>
          {mints.map((m) => (
            <TagsInputItem key={m} value={m}>
              {m}
            </TagsInputItem>
          ))}
          <TagsInputInput placeholder="Add a mint" />
        </TagsInputList>
      </TagsInput>
      <FieldDescription>The payer must use one of these. Enter or a comma adds one.</FieldDescription>
    </Field>
  );
}

function ExamplePicker() {
  const [open, setOpen] = useState(false);
  const [picked, setPicked] = useState(examples[1]!.label);
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button className="w-72 justify-between font-normal max-sm:w-full" data-capture-open="command">
          <span className="truncate">{picked}</span>
          <ChevronsUpDown className="text-muted-foreground" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto max-w-[min(28rem,calc(100vw-32px))] min-w-(--radix-popover-trigger-width) p-0 [&_[data-slot=command-list]]:max-h-[min(324px,calc(var(--radix-popover-content-available-height)-60px))]" align="start">
        <Command defaultValue={picked}>
          <CommandInput placeholder="Search examples…" />
          <CommandList>
            <CommandEmpty>No example matches.</CommandEmpty>
            <CommandGroup heading="Examples">
              {examples.map((e) => (
                <CommandItem
                  key={e.label}
                  value={e.label}
                  onSelect={() => {
                    setPicked(e.label);
                    setOpen(false);
                  }}
                >
                  <span className="min-w-0 flex-1">{e.label}</span>
                  <Check className={e.label === picked ? "text-foreground" : "invisible"} />
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}

export function Inputs() {
  const [value, setValue] = useState(invoiceValue);
  return (
    <Group id="inputs" title="Inputs" intro="Fields share the button's pill and hairline. The hairline darkens on hover, turns ink on focus and red when what's in it is wrong.">
      <Entry id="input" props={[["aria-invalid", "boolean", "false"], ["disabled", "boolean", "false"]]} title="Input and field" source="@/components/ui/input · field" summary="One line of text, with its label above and a sentence of help or the error below." code={`import { Input } from "@/components/ui/input";
import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field";

<Field data-invalid>
  <FieldLabel htmlFor="amount">Amount</FieldLabel>
  <Input id="amount" aria-invalid />
  <FieldError>Sats are whole numbers.</FieldError>
</Field>`}>
        <Example title="Fields">
          <div className="grid grid-cols-2 gap-6 max-sm:grid-cols-1">
            <Field>
              <FieldLabel htmlFor="mint">Mint</FieldLabel>
              <Input id="mint" defaultValue="https://mint.minibits.cash/Bitcoin" />
              <FieldDescription>Asked for its keysets when live lookups are on.</FieldDescription>
            </Field>
            <Field data-invalid>
              <FieldLabel htmlFor="amount">Amount</FieldLabel>
              <Input id="amount" defaultValue="21,000.5" aria-invalid />
              <FieldError>Sats are whole numbers.</FieldError>
            </Field>
            <Field>
              <FieldLabel htmlFor="empty">Lightning address</FieldLabel>
              <Input id="empty" placeholder="name@example.com" />
            </Field>
            <Field data-disabled>
              <FieldLabel htmlFor="off">Network</FieldLabel>
              <Input id="off" defaultValue="mainnet" disabled />
            </Field>
          </div>
        </Example>
        <Example title="States">
          <div className="grid grid-cols-5 gap-4 max-lg:grid-cols-3 max-sm:grid-cols-2">
            {[
              ["rest", ""],
              ["hover", "shadow-[inset_0_0_0_1px_var(--muted-ink)]"],
              ["focus-visible", "shadow-[inset_0_0_0_1.5px_var(--fg)]"],
              ["invalid", "shadow-[inset_0_0_0_1.5px_var(--fail)]"],
              ["disabled", ""],
            ].map(([label, cls]) => (
              <Specimen key={label} label={label}>
                <Input aria-label={label} defaultValue={label === "invalid" ? "21,000.5" : "21,000"} aria-invalid={label === "invalid" || undefined} disabled={label === "disabled"} className={cls} />
              </Specimen>
            ))}
          </div>
        </Example>
        <Usage use={["A short value someone types: a URL, an amount, an address.", "Label above, help or the error below, in a sentence."]} avoid={["Long or pasted text: use a textarea.", "Placeholder text as the label."]} />
      </Entry>

      <Entry id="textarea" props={[["aria-invalid", "boolean", "false"], ["rows", "number", "grows with content"]]} title="Textarea" source="@/components/ui/textarea" summary="Several lines of text. It grows with what's in it; encoded data in it is monospace and wraps anywhere." code={`import { Textarea } from "@/components/ui/textarea";

<Textarea placeholder="What should the payee see?" />`}>
        <Example title="Fields">
          <div className="grid grid-cols-2 gap-6 max-sm:grid-cols-1">
            <Field>
              <FieldLabel htmlFor="memo">Description</FieldLabel>
              <Textarea id="memo" defaultValue="Flat white, Kelbie's Coffee" />
            </Field>
            <Field data-invalid>
              <FieldLabel htmlFor="raw">Request JSON</FieldLabel>
              <Textarea id="raw" aria-invalid className="font-mono text-[12px]" defaultValue={'{ "a": 21000, "u": "sat", "m": [ }'} />
              <FieldError>Expected a value at line 1, column 32.</FieldError>
            </Field>
          </div>
        </Example>
        <Usage use={["Text longer than a line, or pasted values."]} avoid={["One short value: use an input."]} />
      </Entry>

      <Entry id="input-group" props={[["InputGroupAddon align", "inline-start | inline-end | block-start | block-end", "inline-start"], ["InputGroupButton size", "xs | sm | icon-xs | icon-sm", "xs"]]} title="Input group" source="@/components/ui/input-group" summary="A field with things inside it: an icon, a hint, a key, or the field's own actions. Actions inside the box belong to what's in it." code={`import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupText, InputGroupTextarea } from "@/components/ui/input-group";

<InputGroup>
  <InputGroupTextarea value={value} onChange={...} />
  <InputGroupAddon align="block-end">
    <InputGroupText>Lightning invoice · 302 characters</InputGroupText>
    <InputGroupButton size="sm" className="ml-auto"><X /> Clear</InputGroupButton>
    <InputGroupButton variant="solid" size="sm"><ClipboardPaste /> Paste</InputGroupButton>
  </InputGroupAddon>
</InputGroup>`}>
        <Example title="A paste box: the textarea with its actions and a reading in its footer">
          <InputGroup>
            <InputGroupTextarea value={value} onChange={(e) => setValue(e.target.value)} rows={3} spellCheck={false} className="max-h-[7.75rem] overflow-y-auto font-mono text-[12px] break-all" placeholder="Paste a payment request, link, invoice or address" aria-label="Something to inspect" />
            <InputGroupAddon align="block-end" className="flex-wrap">
              <InputGroupText className="max-sm:basis-full">{value ? `Lightning invoice · ${value.length} characters` : "Nothing pasted"}</InputGroupText>
              <InputGroupButton className="ml-auto" size="sm" disabled={!value} onClick={() => setValue("")}>
                <X /> Clear
              </InputGroupButton>
              <InputGroupButton variant="solid" size="sm" onClick={async () => setValue(await navigator.clipboard.readText())}>
                <ClipboardPaste /> Paste
              </InputGroupButton>
            </InputGroupAddon>
          </InputGroup>
        </Example>
        <Example title="Search, with its shortcut (hidden on touch screens)">
          <InputGroup className="max-w-sm">
            <InputGroupAddon>
              <Search />
            </InputGroupAddon>
            <InputGroupInput placeholder="Filter fields" aria-label="Filter fields" />
            <InputGroupAddon align="inline-end">
              <KbdGroup>
                <Kbd>⌘</Kbd>
                <Kbd>K</Kbd>
              </KbdGroup>
            </InputGroupAddon>
          </InputGroup>
        </Example>
        <Usage use={["Actions that act on the field's content: paste, clear, copy.", "A leading icon that says what the field is for."]} avoid={["Page actions: they go outside, with the other buttons."]} />
      </Entry>

      <Entry id="tags-input" title="Tags input" source="@/components/ui/tags-input" summary="A list of short values typed one at a time: each becomes a chip you can edit or remove. Enter or a comma adds one; Backspace selects the last." props={[["value / onValueChange", "string[]"], ["editable", "boolean", "false"], ["max", "number"]]} code={`import { TagsInput, TagsInputInput, TagsInputItem, TagsInputList } from "@/components/ui/tags-input";

<TagsInput value={mints} onValueChange={setMints} editable>
  <TagsInputList>
    {mints.map((m) => <TagsInputItem key={m} value={m}>{m}</TagsInputItem>)}
    <TagsInputInput placeholder="Add a mint" />
  </TagsInputList>
</TagsInput>`}>
        <Example title="A request's mint list">
          <MintList />
        </Example>
        <Usage use={["Several short values of one kind: mints, relays, labels."]} avoid={["Long values or free text: use a textarea, one per line.", "Choices from a known list: use checkboxes or a combobox."]} />
      </Entry>

      <Entry id="key-value" title="Key-value" source="@/components/ui/key-value" summary="Pairs to add, edit and remove: a key, its value, and a remove button per row, with Add at the end. Pasting several lines of key=value fills several rows." props={[["value / onValueChange", "{ id, key, value }[]"], ["allowDuplicateKeys", "boolean", "false"], ["maxItems / minItems", "number"], ["keyPlaceholder / valuePlaceholder", "string"]]} code={`import { KeyValue, KeyValueAdd, KeyValueItem, KeyValueKeyInput, KeyValueList, KeyValueRemove, KeyValueValueInput } from "@/components/ui/key-value";

<KeyValue defaultValue={[{ id: "1", key: "a", value: "21000" }]}>
  <KeyValueList>
    <KeyValueItem>
      <KeyValueKeyInput />
      <KeyValueValueInput />
      <KeyValueRemove />
    </KeyValueItem>
  </KeyValueList>
  <KeyValueAdd />
</KeyValue>`}>
        <Example title="A request's fields, by their wire keys">
          <KeyValue
            defaultValue={[
              { id: "a", key: "a", value: "21000" },
              { id: "u", key: "u", value: "sat" },
              { id: "d", key: "d", value: "Flat white, Kelbie's Coffee" },
            ]}
            keyPlaceholder="Key"
            valuePlaceholder="Value"
          >
            <KeyValueList>
              <KeyValueItem>
                <KeyValueKeyInput className="w-28 flex-none font-mono text-[12px] max-sm:w-20" />
                <KeyValueValueInput className="flex-1" />
                <KeyValueRemove />
              </KeyValueItem>
            </KeyValueList>
            <KeyValueAdd className="w-fit">
              <Plus /> Add field
            </KeyValueAdd>
          </KeyValue>
        </Example>
        <Keys>Tab moves key, value, remove, then the next row. Pasting key=value lines into a key adds a row for each.</Keys>
        <Usage use={["Editing a structure field by field: a request's tags, HTTP headers, metadata."]} avoid={["A fixed set of known fields: use labelled inputs.", "Nested data: edit it as JSON in a textarea."]} />
      </Entry>

      <Entry id="select" props={[["NativeSelect size", "sm | default", "default"], ["Command value", "string: the highlighted item"]]} title="Select and combobox" source="@/components/ui/native-select · command · popover" summary="Choose one of a list. The native select is the phone's own picker; the combobox adds search when the list is long or the names are similar." code={`import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";

<NativeSelect aria-label="Load an example">
  {examples.map((e, i) => <NativeSelectOption key={i} value={i}>{e.label}</NativeSelectOption>)}
</NativeSelect>

// Combobox: a Button in a Popover holding a Command (search, list, empty state).`}>
        <Example title="Pickers">
          <Specimens>
            <Specimen label="native select" className="max-sm:w-full">
              <NativeSelect defaultValue="1" className="w-72 max-sm:w-full" aria-label="Load an example">
                {examples.map((e, i) => (
                  <NativeSelectOption key={e.label} value={i}>
                    {e.label}
                  </NativeSelectOption>
                ))}
              </NativeSelect>
            </Specimen>
            <Specimen label="combobox" className="max-sm:w-full">
              <ExamplePicker />
            </Specimen>
          </Specimens>
        </Example>
        <Example title="States">
          <Specimens>
            {[
              ["rest", ""],
              ["focus-visible", "[&_select]:shadow-[inset_0_0_0_1.5px_var(--fg)]"],
              ["invalid", ""],
              ["disabled", ""],
            ].map(([label, cls]) => (
              <Specimen key={label} label={label} className="max-sm:w-full">
                <NativeSelect aria-label={label} className={`w-44 max-sm:w-full ${cls}`} disabled={label === "disabled"} aria-invalid={label === "invalid" || undefined}>
                  <NativeSelectOption>Lightning invoice</NativeSelectOption>
                </NativeSelect>
              </Specimen>
            ))}
          </Specimens>
        </Example>
        <Usage use={["Native select for up to a dozen short options.", "Combobox past that, or when people know the name they want."]} avoid={["Either for two or three options: use a toggle group."]} />
      </Entry>

      <Entry id="switch" props={[["checked / defaultChecked", "boolean", "false"], ["disabled", "boolean", "false"], ["RadioGroup value", "string"]]} title="Checkbox, radio and switch" source="@/components/ui/checkbox · radio-group · switch" summary="A switch turns a setting on or off at once. A checkbox picks any number of things to act on together. A radio picks one of a few, each needing a sentence." code={`import { Switch } from "@/components/ui/switch";

<Field orientation="horizontal">
  <Switch id="live" defaultChecked />
  <FieldLabel htmlFor="live">Live lookups</FieldLabel>
</Field>`}>
        <Example title="Controls">
          <div className="grid gap-4">
            <Field orientation="horizontal">
              <Switch id="live" defaultChecked />
              <FieldLabel htmlFor="live">Live lookups</FieldLabel>
            </Field>
            <Field orientation="horizontal">
              <Switch id="wire" />
              <FieldLabel htmlFor="wire">Show wire keys</FieldLabel>
            </Field>
            <Separator />
            {["On-chain", "Lightning", "Cashu"].map((m, i) => (
              <Field key={m} orientation="horizontal">
                <Checkbox id={`m-${m}`} defaultChecked={i > 0} />
                <FieldLabel htmlFor={`m-${m}`}>Accept {m}</FieldLabel>
              </Field>
            ))}
            <Field orientation="horizontal" data-disabled>
              <Checkbox id="m-ecash" disabled />
              <FieldLabel htmlFor="m-ecash">Accept BOLT12 offers</FieldLabel>
            </Field>
            <Separator />
            <RadioGroup defaultValue="strict" aria-label="Mint list">
              {[
                ["strict", "Only these mints", "The payer must use one of the listed mints."],
                ["any", "Any mint", "The receiver swaps tokens from unknown mints."],
              ].map(([v, label, help]) => (
                <Field key={v} orientation="horizontal" className="items-start">
                  <RadioGroupItem value={v} id={`r-${v}`} className="mt-0.5" />
                  <div>
                    <FieldLabel htmlFor={`r-${v}`}>{label}</FieldLabel>
                    <FieldDescription>{help}</FieldDescription>
                  </div>
                </Field>
              ))}
            </RadioGroup>
          </div>
        </Example>
        <Example title="States">
          <Specimens className="items-center">
            <Specimen label="unchecked">
              <Checkbox aria-label="unchecked" />
            </Specimen>
            <Specimen label="checked">
              <Checkbox aria-label="checked" defaultChecked />
            </Specimen>
            <Specimen label="focus-visible">
              <Checkbox aria-label="focused" className="outline-2 outline-offset-2 outline-foreground" />
            </Specimen>
            <Specimen label="invalid">
              <Checkbox aria-label="invalid" aria-invalid />
            </Specimen>
            <Specimen label="disabled">
              <Checkbox aria-label="disabled" disabled />
            </Specimen>
            <Specimen label="disabled · checked">
              <Checkbox aria-label="disabled, checked" disabled defaultChecked />
            </Specimen>
            <Specimen label="radio · chosen">
              <RadioGroup defaultValue="a" aria-label="chosen">
                <RadioGroupItem value="a" aria-label="chosen" />
              </RadioGroup>
            </Specimen>
            <Specimen label="radio · focus-visible">
              <RadioGroup aria-label="focused">
                <RadioGroupItem value="a" aria-label="focused" className="outline-2 outline-offset-2 outline-foreground" />
              </RadioGroup>
            </Specimen>
            <Specimen label="radio · disabled">
              <RadioGroup defaultValue="a" aria-label="disabled" disabled>
                <RadioGroupItem value="a" aria-label="disabled" />
              </RadioGroup>
            </Specimen>
            <Specimen label="switch · off">
              <Switch aria-label="off" />
            </Specimen>
            <Specimen label="switch · focus-visible">
              <Switch aria-label="focused" defaultChecked className="outline-2 outline-offset-2 outline-foreground" />
            </Specimen>
            <Specimen label="switch · disabled">
              <Switch aria-label="disabled" disabled />
            </Specimen>
          </Specimens>
        </Example>
        <Usage
          use={["Switch: settings that apply at once, with no Save.", "Checkbox: any number of things, acted on together.", "Radio: one of two to five, when each needs a line of explanation."]}
          avoid={["A switch inside a form that's submitted later.", "A radio for short options with no explanation: use a toggle group."]}
        />
      </Entry>
    </Group>
  );
}

export function Navigation() {
  return (
    <Group id="navigation" title="Navigation and disclosure" intro="Ways to show one part at a time: tabs for peers, a toggle group for views of the same thing, and accordions for detail most people skip.">
      <Entry id="tabs" props={[["TabsList variant", "default (track) | line", "default"], ["Tabs orientation", "horizontal | vertical", "horizontal"]]} title="Tabs" source="@/components/ui/tabs" summary="Switches between peer views in place. The track for a few short labels; the line for section-level tabs." code={`import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

<Tabs defaultValue="link">
  <TabsList>            {/* variant="line" for section tabs */}
    <TabsTrigger value="link">Link</TabsTrigger>
    <TabsTrigger value="lightning">Lightning</TabsTrigger>
  </TabsList>
  <TabsContent value="link">…</TabsContent>
</Tabs>`}>
        <Example title="Track">
          <Tabs defaultValue="0">
            <TabsList>
              {(link.qr ?? []).map((q, i) => (
                <TabsTrigger key={q.label} value={String(i)}>
                  {q.label}
                </TabsTrigger>
              ))}
            </TabsList>
            {(link.qr ?? []).map((q, i) => (
              <TabsContent key={q.label} value={String(i)} className="pt-3 text-[13px] text-text-2">
                {q.label}: {q.value.length} characters to scan.
              </TabsContent>
            ))}
          </Tabs>
        </Example>
        <Example title="States">
          <Specimens>
            <Specimen label="track · focus-visible">
              <Tabs defaultValue="a">
                <TabsList>
                  <TabsTrigger value="a">Link</TabsTrigger>
                  <TabsTrigger value="b" className="outline-2 outline-offset-2 outline-foreground">
                    Lightning
                  </TabsTrigger>
                </TabsList>
              </Tabs>
            </Specimen>
            <Specimen label="track · disabled tab">
              <Tabs defaultValue="a">
                <TabsList>
                  <TabsTrigger value="a">Link</TabsTrigger>
                  <TabsTrigger value="b" disabled>
                    Cashu
                  </TabsTrigger>
                </TabsList>
              </Tabs>
            </Specimen>
            <Specimen label="line · focus-visible">
              <Tabs defaultValue="a">
                <TabsList variant="line">
                  <TabsTrigger value="a">On-chain</TabsTrigger>
                  <TabsTrigger value="b" className="outline-2 outline-offset-2 outline-foreground">
                    Lightning
                  </TabsTrigger>
                </TabsList>
              </Tabs>
            </Specimen>
          </Specimens>
        </Example>
        <Example title="Line">
          <Tabs defaultValue="lightning">
            <TabsList variant="line">
              <TabsTrigger value="onchain">On-chain</TabsTrigger>
              <TabsTrigger value="lightning">Lightning</TabsTrigger>
              <TabsTrigger value="cashu">Cashu</TabsTrigger>
            </TabsList>
            <TabsContent value="lightning" className="pt-4 text-[13px] text-text-2">
              {text(invoice.headline)}, {invoice.kind}.
            </TabsContent>
          </Tabs>
        </Example>
        <Usage use={["Peer views of one thing that don't need to be seen together."]} avoid={["Steps in a sequence, or content people compare side by side."]} />
      </Entry>

      <Entry id="toggle-group" props={[["type", "single | multiple"], ["size", "sm | default | lg", "default"], ["disabled", "boolean", "false"]]} title="Toggle group" source="@/components/ui/toggle-group" summary="Picks one of two to four views of the same content. The chosen one is a raised chip on the track, as in tabs. Use type multiple for independent filters that can be on together." code={`import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

<ToggleGroup type="single" defaultValue="meaning" aria-label="View">
  <ToggleGroupItem value="meaning">Meaning</ToggleGroupItem>
  <ToggleGroupItem value="wire">Wire</ToggleGroupItem>
</ToggleGroup>`}>
        <Example title="Variants">
          <Specimens>
            <Specimen label="default">
              <ToggleGroup type="single" defaultValue="meaning" aria-label="View">
                <ToggleGroupItem value="meaning">Meaning</ToggleGroupItem>
                <ToggleGroupItem value="wire">Wire</ToggleGroupItem>
                <ToggleGroupItem value="json">JSON</ToggleGroupItem>
              </ToggleGroup>
            </Specimen>
            <Specimen label="focus-visible">
              <ToggleGroup type="single" defaultValue="meaning" aria-label="View, focused">
                <ToggleGroupItem value="meaning">Meaning</ToggleGroupItem>
                <ToggleGroupItem value="wire" className="outline-2 outline-offset-2 outline-foreground">
                  Wire
                </ToggleGroupItem>
              </ToggleGroup>
            </Specimen>
            <Specimen label="disabled">
              <ToggleGroup type="single" defaultValue="meaning" aria-label="View" disabled>
                <ToggleGroupItem value="meaning">Meaning</ToggleGroupItem>
                <ToggleGroupItem value="wire">Wire</ToggleGroupItem>
              </ToggleGroup>
            </Specimen>
            <Specimen label="sm">
              <ToggleGroup type="single" defaultValue="sat" size="sm" aria-label="Unit">
                <ToggleGroupItem value="sat">sat</ToggleGroupItem>
                <ToggleGroupItem value="btc">BTC</ToggleGroupItem>
              </ToggleGroup>
            </Specimen>
          </Specimens>
        </Example>
        <Usage use={["Two to four views or units of the same content."]} avoid={["Navigation between pages: use links.", "More than four options: use a select."]} />
      </Entry>

      <Entry id="accordion" props={[["type", "single | multiple"], ["collapsible", "boolean (single only)", "false"]]} title="Accordion" source="@/components/ui/accordion" summary="Folds a long report by part. The first part opens; the rest wait." code={`import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

<Accordion type="single" collapsible defaultValue="invoice">
  <AccordionItem value="invoice">
    <AccordionTrigger>Invoice</AccordionTrigger>
    <AccordionContent>…</AccordionContent>
  </AccordionItem>
</Accordion>`}>
        <Example title="Report parts">
          <Accordion type="single" collapsible defaultValue={invoice.sections[0]!.title}>
            {invoice.sections.slice(0, 3).map((s) => (
              <AccordionItem key={s.title} value={s.title}>
                <AccordionTrigger>{s.title}</AccordionTrigger>
                <AccordionContent>
                  {s.rows?.length ? (
                    <DataList className="border-t-0 [&>div:last-child]:border-b-0">
                      {s.rows.slice(0, 3).map((r) => (
                        <DataListItem key={r.label} label={r.label} hint={r.key}>
                          <span dangerouslySetInnerHTML={{ __html: r.value }} />
                        </DataListItem>
                      ))}
                    </DataList>
                  ) : (
                    <p className="text-text-2">Tools for the raw encoding.</p>
                  )}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Example>
        <Usage use={["Detail most readers skip: raw fields, encodings, tools."]} avoid={["The answer itself, or anything people come for: keep it open."]} />
      </Entry>
    </Group>
  );
}

export function Data() {
  return (
    <Group id="data" title="Data" intro="Showing what something is: labelled values, tables, lists of things, short labels, statuses, and raw data to copy.">
      <Entry id="data-list" props={[["DataListItem label", "ReactNode"], ["hint", "string: the wire tag"], ["copy", "string: shows a copy action"], ["mono", "boolean", "false"]]} title="Data list" source="@/components/data-list" summary="Labelled values read down the page, with a copy action on each row. The grey chip is the field's tag on the wire (d is the description in a BOLT11 invoice). The workhorse of an inspector." code={`import { DataList, DataListItem } from "@/components/data-list";

<DataList>
  <DataListItem label="Description" hint="d">Flat white, Kelbie's Coffee</DataListItem>
  <DataListItem label="Payment hash" hint="p" copy={hash} mono>{hash}</DataListItem>
</DataList>`}>
        <Example title="Invoice fields" flush className="px-6 py-1 max-sm:px-4">
          <DataList className="border-t-0 [&>div:last-child]:border-b-0">
            {invoiceRows.slice(0, 7).map((r) => (
              <DataListItem key={r.label} label={r.label} hint={r.key} copy={/hash|payee|description|key/i.test(r.label) ? text(r.value) : undefined} mono={/hash|payee|key/i.test(r.label)}>
                <span dangerouslySetInnerHTML={{ __html: r.value }} />
              </DataListItem>
            ))}
          </DataList>
        </Example>
        <Usage use={["One thing's fields: an invoice, a request, a mint.", "Copy on rows people paste elsewhere."]} avoid={["Many things compared field by field: use a table."]} />
      </Entry>

      <Entry id="table" props={[["TableHead / TableCell className", "text-right for numbers"]]} title="Table" source="@/components/ui/table" summary="Many things with the same fields, compared across. Numbers align right." code={`import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

<Table>
  <TableHeader><TableRow><TableHead>Way to pay</TableHead><TableHead className="text-right">Amount</TableHead></TableRow></TableHeader>
  <TableBody><TableRow><TableCell>Lightning</TableCell><TableCell className="text-right tabular-nums">21,000 sat</TableCell></TableRow></TableBody>
</Table>`}>
        <Example title="Ways to pay" flush className="px-6 py-2 max-sm:px-4">
          <Table className="[&_td:first-child]:pl-0 [&_td:last-child]:pr-0 [&_th:first-child]:pl-0 [&_th:last-child]:pr-0">
            <TableHeader>
              <TableRow>
                <TableHead>Way to pay</TableHead>
                <TableHead className="max-sm:hidden">Kind</TableHead>
                <TableHead className="text-right">Amount</TableHead>
                <TableHead className="w-24">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {(link.methods ?? []).map((m) => (
                <TableRow key={m.label}>
                  <TableCell className="font-medium">{m.label}</TableCell>
                  <TableCell className="text-text-2 max-sm:hidden">{m.report.kind}</TableCell>
                  <TableCell className="text-right tabular-nums">{text(m.report.headline).replace(/^.*?(\d[\d,]* sat).*$/, "$1")}</TableCell>
                  <TableCell>
                    <Badge variant="pass">Valid</Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Example>
        <Usage use={["Rows that are the same kind of thing."]} avoid={["One thing's fields (data list).", "More than four columns on a phone: drop or stack the rest."]} />
      </Entry>

      <Entry id="data-table" title="Data table" source="@/components/data-table" summary="A table to sort and filter: headers sort on click, the field above filters every column. For lists long enough that people look for one row." props={[["data", "T[]"], ["columns", "ColumnDef<T>[]: header, cell, meta.align"], ["filter", "string: the filter's placeholder; none when absent"], ["initialSort", "SortingState", "[]"], ["empty", "string", "Nothing matches."]]} code={`import { DataTable, type ColumnDef } from "@/components/data-table";

const columns: ColumnDef<Tool>[] = [
  { accessorKey: "name", header: "Name" },
  { accessorKey: "year", header: "Year", meta: { align: "right" } },
];

<DataTable data={tools} columns={columns} filter="Filter tools" initialSort={[{ id: "year", desc: true }]} />`}>
        <Example title="The homepage's tools, sorted by year" flush className="px-6 py-4 max-sm:px-4">
          <DataTable data={tools} columns={toolColumns} filter="Filter tools" initialSort={[{ id: "year", desc: true }]} empty="No tool matches." />
        </Example>
        <Usage use={["Ten or more rows that people sort or search.", "Numbers right-aligned in tabular figures."]} avoid={["A handful of rows: a plain table reads faster.", "One thing's fields: use a data list."]} />
      </Entry>

      <Entry id="item" props={[["variant", "default | outline | muted", "default"], ["size", "default | sm", "default"]]} title="Item" source="@/components/ui/item" summary="A thing in a list: what it is, a line about it, and what you can do with it." code={`import { Item, ItemActions, ItemContent, ItemDescription, ItemMedia, ItemTitle } from "@/components/ui/item";

<Item>
  <ItemMedia><StatusMark level="pass" /></ItemMedia>
  <ItemContent>
    <ItemTitle>Lightning</ItemTitle>
    <ItemDescription>Valid · Lightning invoice · 21,000 sat</ItemDescription>
  </ItemContent>
  <ItemActions><Button size="sm">Show</Button></ItemActions>
</Item>`}>
        <Example title="Ways to pay" flush className="px-2 max-sm:px-0">
          <ItemGroup>
            {(link.methods ?? []).map((m, i) => (
              <div key={m.label}>
                {i > 0 && <ItemSeparator />}
                <Item>
                  <ItemMedia>
                    <StatusMark level="pass" />
                  </ItemMedia>
                  <ItemContent>
                    <ItemTitle>{m.label}</ItemTitle>
                    <ItemDescription>
                      <span className="text-pass">Valid</span>{" ·\u00a0"}<span className="whitespace-nowrap">{m.report.kind}</span>{" ·\u00a0"}<span className="whitespace-nowrap">{text(m.report.headline).replace(" BTC ", " BTC · ")}</span>
                    </ItemDescription>
                  </ItemContent>
                  <ItemActions>
                    <Button size="sm">Show</Button>
                  </ItemActions>
                </Item>
              </div>
            ))}
          </ItemGroup>
        </Example>
        <Usage use={["A list of things that each lead somewhere or can be acted on."]} avoid={["Labelled fields of one thing: use a data list."]} />
      </Entry>

      <Entry id="badge" props={[["variant", "outline | secondary | pass | warn | fail | default", "outline"], ["asChild", "boolean: render a link", "false"]]} title="Badge" source="@/components/ui/badge" summary="A word or two attached to something else: a spec it follows, a count, a state." code={`import { Badge } from "@/components/ui/badge";

<Badge>NUT-18</Badge>
<Badge asChild><a href={specUrl}>NUT-18</a></Badge>
<Badge variant="pass">Valid</Badge>  {/* warn, fail, secondary, default */}`}>
        <Example title="Variants">
          <Specimens>
            <Specimen label="outline">
              <Badge>NUT-18</Badge>
            </Specimen>
            <Specimen label="as a link">
              <Badge asChild>
                <a href="https://github.com/cashubtc/nuts/blob/main/18.md">
                  NUT-18 <ArrowUpRight />
                </a>
              </Badge>
            </Specimen>
            <Specimen label="secondary">
              <Badge variant="secondary">3 ways</Badge>
            </Specimen>
            <Specimen label="pass">
              <Badge variant="pass">Valid</Badge>
            </Specimen>
            <Specimen label="warn">
              <Badge variant="warn">Expires soon</Badge>
            </Specimen>
            <Specimen label="fail">
              <Badge variant="fail">Expired</Badge>
            </Specimen>
            <Specimen label="default · emphasis">
              <Badge variant="default">New</Badge>
            </Specimen>
          </Specimens>
        </Example>
        <Usage use={["A spec name, a count, a short state beside a title or row."]} avoid={["Anything clickable that isn't a link to its subject.", "Sentences."]} />
      </Entry>

      <Entry id="status" props={[["level", "pass | warn | fail | info"], ["StatusList items", "{ level, text }[]"]]} title="Status" source="@/components/status" summary="Pass, warning, fail and note, as a mark beside words. The mark is never alone." code={`import { StatusList, StatusMark, StatusText } from "@/components/status";

<StatusText level="pass">Payable</StatusText>
<StatusList items={[{ level: "fail", text: "The P2PK key isn't a valid point." }]} />`}>
        <Example title="Marks and findings">
          <div className="grid gap-6">
            <Specimens>
              <StatusText level="pass">Payable</StatusText>
              <StatusText level="warn">Payable, with a warning</StatusText>
              <StatusText level="fail">Can't be paid as it is</StatusText>
              <StatusText level="info">Single use</StatusText>
            </Specimens>
            <StatusList
              className="max-w-[64ch]"
              items={[
                { level: "pass", text: "The signature is valid and names the payee's node." },
                { level: "info", text: "Single use: the receiver accepts one payment for it." },
                { level: "fail", text: "The P2PK key isn't a valid point on secp256k1." },
                { level: "warn", text: "The mint couldn't be reached, so its keysets weren't checked." },
              ]}
            />
          </div>
        </Example>
        <Usage use={["Checks and verdicts: one mark per finding, worst first."]} avoid={["Decoration, or a mark without words."]} />
      </Entry>

      <Entry id="hash" title="Hash" source="@/components/hash" summary="A long value shortened in the middle, so both ends stay readable. The whole value is in the tooltip and copies in one click." props={[["value", "string"], ["keep", "number: characters at each end", "8"], ["what", "string: what the copy action names"]]} code={`import { Hash } from "@/components/hash";

<Hash value={paymentHash} what="payment hash" />`}>
        <Example title="Where space is short: rows, tables, lists">
          <DataList className="border-t-0 [&>div:last-child]:border-b-0">
            {invoiceRows
              .filter((r) => /hash|payee/i.test(r.label))
              .map((r) => (
                <DataListItem key={r.label} label={r.label} hint={r.key}>
                  <Hash value={text(r.value)} what={r.label.toLowerCase()} />
                </DataListItem>
              ))}
            <DataListItem label="Address">
              <Hash value="bc1qar0srrr7xfkvy5l643lydnw9re59gtzzwf5mdq" keep={10} what="address" />
            </DataListItem>
          </DataList>
        </Example>
        <Usage use={["Hashes, keys and addresses where the row has no room for all of it.", "Enough characters at each end to tell two values apart."]} avoid={["The value someone came to check: show it whole, in a code block.", "Anything a person reads as words."]} />
      </Entry>

      <Entry id="qr-code" title="QR code" source="@/components/qr-code" summary="Something to scan: dark on white in both themes, with its quiet zone, on a 12px frame. It fills its container, so the container sets its size." props={[["value", "string"], ["label", "string: what it encodes, for screen readers"], ["className", "the frame, e.g. its width"]]} code={`import { QrCode } from "@/components/qr-code";

<QrCode value={invoice} label="Lightning invoice" className="w-56" />`}>
        <Example title="Sizes: 160 beside text, 232 as the page's subject">
          <div className="flex flex-wrap items-end gap-8">
            <div className="grid justify-items-start gap-2">
              <QrCode value={invoiceValue} label="Lightning invoice" className="w-40" />
              <span className="font-mono text-[11px] text-muted-foreground">160</span>
            </div>
            <div className="grid justify-items-start gap-2">
              <QrCode value={invoiceValue} label="Lightning invoice" className="w-[232px]" />
              <span className="font-mono text-[11px] text-muted-foreground">232</span>
            </div>
          </div>
        </Example>
        <Usage use={["Anything a phone should pick up: invoices, links, requests.", "A copy action beside it, for people already on the device."]} avoid={["Coloured or inverted codes: some wallets won't read them.", "Codes smaller than 160px for long values."]} />
      </Entry>

      <Entry id="relative-time" title="Relative time" source="@/components/ui/relative-time-card" summary="A date that shows its time in UTC and the reader's zone on hover, and how long ago it was. The date reads on its own; the card adds detail." props={[["date", "Date | string | number"], ["timezones", "string[]", "[\"UTC\"]"], ["variant", "default | muted | ghost", "default"]]} code={`import { RelativeTimeCard } from "@/components/ui/relative-time-card";

<RelativeTimeCard date="2026-10-01T00:00:00Z" />`}>
        <Example title="In a data list">
          <DataList className="border-t-0 [&>div:last-child]:border-b-0">
            <DataListItem label="Created">
              <RelativeTimeCard date="2026-10-01T00:00:00Z" data-capture-hover="relative-time" />
            </DataListItem>
            <DataListItem label="Expires" hint="x">
              <RelativeTimeCard date="2036-09-28T00:00:00Z" />
            </DataListItem>
          </DataList>
        </Example>
        <Keys>Hover or focus shows the card after half a second. On a phone there's no hover, so the date alone must say enough.</Keys>
        <Usage use={["Timestamps people compare across zones: creation, expiry, last seen."]} avoid={["Dates where the time doesn't matter: write the date."]} />
      </Entry>

      <Entry id="code-block" props={[["value", "string"], ["title", "ReactNode"], ["nowrap", "boolean: keep lines, scroll sideways", "false"]]} title="Code block" source="@/components/code-block" summary="Encoded data or code to read and copy. Encoded strings wrap anywhere; code keeps its lines." code={`import { CodeBlock } from "@/components/code-block";

<CodeBlock title="Lightning invoice" value={invoice} />
<CodeBlock title="Install" value="bun add uqr" nowrap />`}>
        <CodeBlock title="Lightning invoice" value={invoiceValue} />
        <CodeBlock title="Request JSON" value={JSON.stringify({ a: 21000, u: "sat", s: true, m: ["https://mint.minibits.cash/Bitcoin"], d: "Flat white, Kelbie's Coffee" }, null, 2)} nowrap />
        <Usage use={["Whole values to copy: invoices, tokens, commands."]} avoid={["Short values inside a sentence: use inline code."]} />
      </Entry>

      <Entry id="json" props={[["data", "unknown"], ["initialDepth", "number", "1"], ["stringTruncate", "number", "50"]]} title="JSON view" source="@/components/ui/json-view" summary="A decoded payload as a tree to fold, with copy on each line." code={`import { JsonView } from "@/components/ui/json-view";

<JsonView data={decoded} initialDepth={2} />`}>
        <Example title="Decoded link">
          <JsonView data={{ kind: link.kind, format: link.format, amount: 21000, unit: "sat", methods: link.methods?.map((m) => m.label), single_use: true, transport: null }} initialDepth={2} />
        </Example>
        <Usage use={["Inspecting a decoded payload whose shape varies."]} avoid={["The answer itself: show what it means first."]} />
      </Entry>
    </Group>
  );
}

export function Feedback() {
  return (
    <Group id="feedback" title="Feedback" intro="What happened and what to do next: alerts that stay with the content, empty and loading states, and toasts for things that happened out of view.">
      <Entry id="alert" props={[["variant", "default | pass | warn | fail", "default"]]} title="Alert" source="@/components/ui/alert" summary="A message that belongs to the content: a verdict, a problem with the input. A soft tint and the title carry the status; the sentence stays neutral." code={`import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

<Alert variant="fail">  {/* pass, warn, fail or default */}
  <StatusMark level="fail" />
  <AlertTitle>Can't be paid as it is</AlertTitle>
  <AlertDescription>The invoice expired on Oct 4, 2026.</AlertDescription>
</Alert>`}>
        <Example title="Variants">
        <div className="grid gap-3">
          <Alert variant="pass">
            <StatusMark level="pass" />
            <AlertTitle>Payable</AlertTitle>
            <AlertDescription>Signature, checksum and expiry all check out.</AlertDescription>
          </Alert>
          <Alert variant="warn">
            <StatusMark level="warn" />
            <AlertTitle>Payable, with a warning</AlertTitle>
            <AlertDescription>The amount in the link and in the invoice differ by 1 sat.</AlertDescription>
          </Alert>
          <Alert variant="fail">
            <StatusMark level="fail" />
            <AlertTitle>Can't be paid as it is</AlertTitle>
            <AlertDescription>The invoice expired on Oct 4, 2026. Ask the payee for a new one.</AlertDescription>
          </Alert>
          <Alert>
            <StatusMark level="info" />
            <AlertTitle>Decoded in your browser</AlertTitle>
            <AlertDescription>Nothing you paste is sent anywhere, except the mint lookups you turn on.</AlertDescription>
          </Alert>
        </div>
        </Example>
        <Usage use={[<><code>warn</code> and <code>fail</code> for problems someone must act on.</>, <><code>pass</code> sparingly: a plain status line often says it better.</>]} avoid={["Events (copied, saved): use a toast or the button's own feedback."]} />
      </Entry>

      <Entry id="empty" props={[["EmptyMedia variant", "default | icon", "default"]]} title="Empty" source="@/components/ui/empty" summary="Where content will be, before there is any: what goes here and the way in." code={`import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty";

<Empty>
  <EmptyHeader>
    <EmptyMedia variant="icon"><Inbox /></EmptyMedia>
    <EmptyTitle>Paste something to inspect</EmptyTitle>
    <EmptyDescription>A payment request, link, invoice or address.</EmptyDescription>
  </EmptyHeader>
  <EmptyContent><Button variant="solid">Paste</Button></EmptyContent>
</Empty>`}>
        <Example title="Before anything is pasted">
          <Empty>
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <Inbox />
              </EmptyMedia>
              <EmptyTitle>Paste something to inspect</EmptyTitle>
              <EmptyDescription>A payment request, bitcoin: link, Lightning invoice, offer or address.</EmptyDescription>
            </EmptyHeader>
            <EmptyContent>
              <Button variant="solid">
                <ClipboardPaste /> Paste
              </Button>
            </EmptyContent>
          </Empty>
        </Example>
        <Usage use={["The first view before input, and lists with nothing in them yet."]} avoid={["Errors: say what went wrong instead."]} />
      </Entry>

      <Entry id="loading" props={[["Skeleton className", "its size"]]} title="Spinner and skeleton" source="@/components/ui/spinner · skeleton" summary="Work in progress. A spinner beside words for a short wait, the words shimmering while they wait; skeletons in the shape of what's coming for a longer one." code={`import { Spinner } from "@/components/ui/spinner";
import { Skeleton } from "@/components/ui/skeleton";

<p><Spinner /> Asking the mint for its keysets…</p>
<Skeleton className="h-3.5 w-1/2" />`}>
        <Example title="A live lookup">
          <div className="grid gap-5">
            <p className="flex items-center gap-2 text-[13px] text-text-2">
              <Spinner className="size-3.5" /> <span className="shimmer">Asking mint.minibits.cash for its keysets…</span>
            </p>
            <DataList className="[&>div:last-child]:border-b-0">
              {["Name", "Keysets", "Melts"].map((l, i) => (
                <DataListItem key={l} label={l}>
                  <Skeleton className="mt-0.5 h-3.5" style={{ width: `${[38, 52, 30][i]}%` }} />
                </DataListItem>
              ))}
            </DataList>
          </div>
        </Example>
        <Usage use={["A spinner and words for waits under a few seconds.", "Skeletons where the layout of what's coming is known."]} avoid={["A full-page spinner while part of the page could already show."]} />
      </Entry>

      <Entry id="toast" props={[["toast(), toast.success(), .error()", "message, { description, action }"], ["Toaster position", "bottom-center | top-center …", "bottom-center"]]} title="Toast" source="@/components/ui/sonner" summary="Says that something happened out of view, then goes. A transient failure gets a Retry; the problem also stays visible where it happened." code={`import { toast } from "sonner";   // <Toaster /> is mounted once per page

toast("Copied a link to this page");
toast.error("Couldn't reach mint.minibits.cash", { description: "Its keysets weren't checked.", action: { label: "Retry", onClick: retry } });`}>
        <Example title="Triggers">
          <Specimens>
            <Button onClick={() => toast.success("Mint added", { description: "Checked on every request now." })} data-capture-open="toast">
              Show a toast
            </Button>
            <Button onClick={() => toast.error("Couldn't reach mint.minibits.cash", { description: "Its keysets weren't checked.", action: { label: "Retry", onClick: () => {} } })} data-capture-open="toast-error">
              Show an error
            </Button>
          </Specimens>
        </Example>
        <Usage use={["Confirming something that happened away from where the person is looking."]} avoid={["Errors that need fixing: show them where the problem is."]} />
      </Entry>
    </Group>
  );
}

export function Overlays() {
  return (
    <Group id="overlays" title="Overlays" intro="Things that float over the page: hints on hover, panels on click, and dialogs and sheets that take over until dismissed. Panels share one floating surface; the tooltip is a small ink label.">
      <Entry id="tooltip" props={[["TooltipContent side", "top | right | bottom | left", "top"], ["sideOffset", "number", "0"], ["HoverCardContent align", "start | center | end", "center"], ["HoverCard openDelay", "number (ms)", "700"], ["collisionPadding", "number", "16"]]} title="Tooltip and hover card" source="@/components/ui/tooltip · hover-card" summary="A tooltip names an icon-only control. A hover card previews what a link leads to; it never holds the only copy of anything." code={`import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

<Tooltip>
  <TooltipTrigger asChild><Button size="icon" aria-label="Open the spec"><ExternalLink /></Button></TooltipTrigger>
  <TooltipContent>Open the spec</TooltipContent>
</Tooltip>`}>
        <Example title="On hover">
          <Specimens className="items-center">
            <CopyButton icon value={invoiceValue} what="invoice" data-capture-hover="tooltip" />
            <p className="text-[13px]">
              Checked against{" "}
              <HoverCard>
                <HoverCardTrigger asChild>
                  <a href="https://github.com/lightning/bolts/blob/master/11-payment-encoding.md" className="font-medium underline decoration-muted-ink underline-offset-3 hover:decoration-foreground" data-capture-hover="hover-card">
                    BOLT11
                  </a>
                </HoverCardTrigger>
                <HoverCardContent className="w-72 text-[13px]">
                  <b className="font-semibold">BOLT #11: Invoice protocol</b>
                  <p className="mt-1 text-text-2">How a Lightning invoice is encoded: bech32, tagged fields, and the payee's signature.</p>
                  <a href="https://github.com/lightning/bolts" className="mt-2 inline-flex items-center gap-1 text-[12px] text-text-2 underline decoration-muted-ink underline-offset-3">github.com/lightning/bolts <ArrowUpRight className="size-3" /></a>
                </HoverCardContent>
              </HoverCard>
              .
            </p>
          </Specimens>
        </Example>
        <Example title="Open, drawn in place">
          {/* The open surfaces as they render, in the page's flow so they stay inside the frame. */}
          <div className="flex flex-wrap items-start gap-x-16 gap-y-8">
            <div className="grid justify-items-center gap-2">
              <span className="relative rounded-md bg-foreground px-3 py-1.5 text-xs text-background">
                Copy invoice
                <span className="absolute -bottom-1 left-1/2 size-2.5 -translate-x-1/2 rotate-45 rounded-[2px] bg-foreground" />
              </span>
              <Button size="icon" aria-label="Copy invoice" tabIndex={-1}>
                <Copy />
              </Button>
            </div>
            <div className="grid justify-items-start gap-1">
              <span className="text-[13px] font-medium underline decoration-muted-ink underline-offset-3">BOLT11</span>
              <div className="w-72 rounded-xl p-4 text-[13px] surface-float max-sm:w-full">
                <b className="font-semibold">BOLT #11: Invoice protocol</b>
                <p className="mt-1 text-text-2">How a Lightning invoice is encoded: bech32, tagged fields, and the payee's signature.</p>
              </div>
            </div>
          </div>
        </Example>
        <Keys>Tooltip: shows on hover and on keyboard focus, after 300ms; Esc hides it. Hover card: hover or focus only, so it never opens on a phone; the link must work on its own.</Keys>
        <Usage use={["Naming an icon-only control.", "Previewing where a link goes."]} avoid={["Anything someone needs to read to proceed: it must be on the page."]} />
      </Entry>

      <Entry id="menu" title="Dropdown menu" source="@/components/ui/dropdown-menu" summary="A short list of actions or choices behind one button. A label names the group; a separator splits unlike actions." props={[["DropdownMenuContent align", "start | center | end", "center"], ["DropdownMenuItem variant", "default | destructive", "default"], ["collisionPadding", "number", "16"]]} code={`import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

<DropdownMenu>
  <DropdownMenuTrigger asChild><Button size="icon" aria-label="More copy formats"><Ellipsis /></Button></DropdownMenuTrigger>
  <DropdownMenuContent align="end">
    <DropdownMenuLabel>Copy as</DropdownMenuLabel>
    <DropdownMenuItem>Lightning link</DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>`}>
        <Example title="Open, drawn in place">
          <div className="grid justify-items-end gap-1 sm:w-fit">
            <Button size="icon" aria-label="More copy formats" tabIndex={-1}>
              <Ellipsis />
            </Button>
            <div className="grid w-52 rounded-xl p-1 text-[13px] surface-float">
              <p className="px-2.5 pt-1.5 pb-1 text-[12px] text-muted-foreground">Copy as</p>
              <span className="rounded-lg bg-accent px-2.5 py-1.5">Lightning link</span>
              <span className="rounded-lg px-2.5 py-1.5">Link to this page</span>
              <span className="-mx-1 my-1 h-px bg-border" />
              <span className="rounded-lg px-2.5 py-1.5">Decoded JSON</span>
            </div>
          </div>
        </Example>
        <Keys>Opens on click, Enter, Space or the down arrow; arrows move through items and typing jumps to one; Esc closes and returns focus to the button.</Keys>
        <Usage use={["Two to seven actions on one thing, when only one deserves a visible button."]} avoid={["Navigation: use links.", "Settings that take effect as you change them: use a popover."]} />
      </Entry>

      <Entry id="popover" props={[["PopoverContent align", "start | center | end", "center"], ["collisionPadding", "number", "16"]]} title="Popover" source="@/components/ui/popover" summary="A small panel of controls tied to its trigger: options for what's beside it. It closes when you click away." code={`import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

<Popover>
  <PopoverTrigger asChild><Button size="icon" aria-label="Display options"><Settings2 /></Button></PopoverTrigger>
  <PopoverContent>…</PopoverContent>
</Popover>`}>
        <Example title="Trigger">
          <Popover>
            <PopoverTrigger asChild>
              <Button data-capture-open="popover">
                <Settings2 /> Display
              </Button>
            </PopoverTrigger>
            <PopoverContent align="start" className="grid w-64 gap-4">
              <p className="text-[12px] text-muted-foreground">Display</p>
              <Field orientation="horizontal">
                <Switch id="pk" defaultChecked />
                <FieldLabel htmlFor="pk">Wire keys</FieldLabel>
              </Field>
              <Field orientation="horizontal" className="justify-between">
                <FieldLabel id="unit-label">Unit</FieldLabel>
                <ToggleGroup type="single" defaultValue="sat" size="sm" aria-labelledby="unit-label">
                  <ToggleGroupItem value="sat">sat</ToggleGroupItem>
                  <ToggleGroupItem value="btc">BTC</ToggleGroupItem>
                </ToggleGroup>
              </Field>
            </PopoverContent>
          </Popover>
        </Example>
        <Example title="Open, drawn in place">
          <div className="grid justify-items-start gap-1">
            <Button tabIndex={-1}>
              <Settings2 /> Display
            </Button>
            <div className="grid w-64 gap-4 rounded-xl p-4 surface-float">
              <p className="text-[12px] text-muted-foreground">Display</p>
              <Field orientation="horizontal">
                <Switch id="pk2" defaultChecked />
                <FieldLabel htmlFor="pk2">Wire keys</FieldLabel>
              </Field>
              <Field orientation="horizontal" className="justify-between">
                <FieldLabel id="unit-label-2">Unit</FieldLabel>
                <ToggleGroup type="single" defaultValue="sat" size="sm" aria-labelledby="unit-label-2">
                  <ToggleGroupItem value="sat">sat</ToggleGroupItem>
                  <ToggleGroupItem value="btc">BTC</ToggleGroupItem>
                </ToggleGroup>
              </Field>
            </div>
          </div>
        </Example>
        <Keys>Opens on click, Enter or Space; focus moves into it; Esc or a click outside closes it and returns focus to the trigger.</Keys>
        <Usage use={["A few settings for the thing beside it."]} avoid={["A list of actions: use a dropdown menu.", "Anything that needs focus until done: use a dialog."]} />
      </Entry>

      <Entry id="confirm" props={[["AlertDialogContent size", "default | sm", "default"]]} title="Confirm dialog" source="@/components/ui/alert-dialog" summary="Asks before something that can't be undone. The title is the question, the button names the action." code={`import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, … } from "@/components/ui/alert-dialog";

<AlertDialog>
  <AlertDialogTrigger asChild><Button className="text-fail">Forget mint</Button></AlertDialogTrigger>
  <AlertDialogContent>
    <AlertDialogHeader><AlertDialogTitle>Forget this mint?</AlertDialogTitle>…</AlertDialogHeader>
    <AlertDialogFooter><AlertDialogCancel>Keep it</AlertDialogCancel><AlertDialogAction variant="destructive">Forget mint</AlertDialogAction></AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>`}>
        <Example title="Trigger">
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button className="text-fail" data-capture-open="confirm">
                Forget mint
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Forget mint.minibits.cash?</AlertDialogTitle>
                <AlertDialogDescription>Its keysets and every request checked against it are deleted from this browser. This can't be undone.</AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Keep it</AlertDialogCancel>
                <AlertDialogAction variant="destructive">Forget mint</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </Example>
        <Example title="Open, drawn in place">
          <div className="grid max-w-md gap-4 rounded-tile p-6 surface-float max-sm:p-5">
            <div className="grid gap-1">
              <p className="text-[17px] leading-tight font-semibold">Forget mint.minibits.cash?</p>
              <p className="text-[13px] text-text-2">Its keysets and every request checked against it are deleted from this browser. This can't be undone.</p>
            </div>
            <div className="flex justify-end gap-2 max-sm:flex-col-reverse">
              <Button tabIndex={-1}>Keep it</Button>
              <Button variant="destructive" tabIndex={-1}>
                Forget mint
              </Button>
            </div>
          </div>
        </Example>
        <Keys>Keep it, the safe choice, holds focus when it opens, so Enter cancels; Esc cancels too. Clicking outside doesn't close it. On phones the main action sits on top, nearest the thumb.</Keys>
        <Usage use={["Destructive or costly actions, once."]} avoid={["Routine actions: undo is kinder than asking."]} />
      </Entry>

      <Entry id="dialog" props={[["DialogContent showCloseButton", "boolean", "true"], ["SheetContent side", "top | right | bottom | left", "right"]]} title="Dialog and sheet" source="@/components/ui/dialog · sheet" summary="Take over until dismissed. A dialog is centred on wider screens and rises from the bottom on phones; a sheet slides from the side. One action spans the footer; two sit at its end, the main one last." code={`import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

<Dialog>
  <DialogTrigger asChild><Button>Enlarge QR</Button></DialogTrigger>
  <DialogContent>
    <DialogHeader><DialogTitle>Lightning invoice</DialogTitle><DialogDescription>…</DialogDescription></DialogHeader>
    …
  </DialogContent>
</Dialog>`}>
        <Example title="Triggers">
          <Specimens>
            <Dialog>
              <DialogTrigger asChild>
                <Button data-capture-open="dialog">Enlarge QR</Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-sm">
                <DialogHeader>
                  <DialogTitle>Lightning invoice</DialogTitle>
                  <DialogDescription>21,000 sat to Kelbie's Coffee. Scan with any Lightning wallet.</DialogDescription>
                </DialogHeader>
                <QrCode value={invoiceValue} label="Lightning invoice" />
                <CopyButton value={invoiceValue} variant="solid" className="w-full">
                  Copy invoice
                </CopyButton>
              </DialogContent>
            </Dialog>
            <Sheet>
              <SheetTrigger asChild>
                <Button data-capture-open="sheet">Field detail</Button>
              </SheetTrigger>
              <SheetContent>
                <SheetHeader>
                  <SheetTitle>Payment hash</SheetTitle>
                  <SheetDescription>What the invoice's p tag holds, and its raw bytes.</SheetDescription>
                </SheetHeader>
                <div className="grid gap-5 px-5">
                  <DataList>
                    <DataListItem label="Tag" hint="p">Payment hash</DataListItem>
                    <DataListItem label="Length">32 bytes</DataListItem>
                    <DataListItem label="Spec">BOLT11</DataListItem>
                  </DataList>
                  <CodeBlock title="Hex" value={text(invoiceRows.find((r) => /hash/i.test(r.label))?.value ?? "")} />
                </div>
              </SheetContent>
            </Sheet>
          </Specimens>
        </Example>
        <Example title="Open, drawn in place">
          <div className="relative grid max-w-sm gap-4 rounded-tile p-6 surface-float max-sm:p-5">
            <span className="absolute top-3 right-3 grid size-8 place-items-center rounded-full text-text-2">
              <X className="size-4" />
            </span>
            <div className="grid gap-1 pr-8">
              <p className="text-[17px] leading-tight font-semibold">Lightning invoice</p>
              <p className="text-[13px] text-text-2">21,000 sat to Kelbie's Coffee. Scan with any Lightning wallet.</p>
            </div>
            <QrCode value={invoiceValue} label="Lightning invoice" className="mx-auto w-48" />
            <Button variant="solid" tabIndex={-1} className="w-full">
              Copy invoice
            </Button>
          </div>
        </Example>
        <Keys>Focus moves to Close, stays inside until it closes, then returns to the trigger. Esc, Close or a click on the scrim closes it; there is no swipe to dismiss, so there is no grab handle.</Keys>
        <Usage use={["A dialog for one task: scan, confirm, edit one thing.", "A sheet to inspect one part in full, especially on a phone."]} avoid={["Content people need beside the page: keep it inline.", "Dialogs that open dialogs."]} />
      </Entry>
    </Group>
  );
}
