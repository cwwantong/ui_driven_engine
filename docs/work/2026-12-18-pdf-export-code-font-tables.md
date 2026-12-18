# PDF export, code font and table styling

**Export PDF** in a lesson's actions menu opens the browser print dialog, where Save as PDF writes the file. The print stylesheet keeps only the lesson at full page width. The workspace header, sidebar, breadcrumbs, buttons and progress panel are left out, and saved notes print at the end. A zero page margin stops browsers printing their own header and footer (date, URL, page numbers). Padding repeated on every page stands in for the margin. Safari may still print the URL. Untick its headers and footers option if it does.

While printing, tabs and steps lay out every section with its label. Accordions, flashcards and quiz attempts print open through CSS only, so printing never records a flashcard as revealed.

Markdown inline code renders as tinted code font that wraps long API names. Fenced blocks and the `code` component share one code block with a language label and a Copy button. Markdown lists use hanging markers. MCP discovery adds a code-font convention and markdown and code examples. The authoring guide and skill say the same.

Tables render as framed cards with a caption bar, tinted column headers, zebra rows and a bold first column. Narrow screens scroll a wide table sideways instead of squeezing its columns.

```mermaid
flowchart LR
    A[Export PDF] --> B[window.print]
    B --> C[beforeprint: tabs and steps show every section]
    C --> D[Print stylesheet: lesson only, no browser header or footer]
    D --> E[Save as PDF]
    E --> F[afterprint: single-section view restored]
```

Verified with typecheck, the unit tests (including new print-mode and code-font tests) and a production build. Checked the new MCP examples against the validator. Rendered PDFs in Chrome from mocked workspace responses: example lessons and a copy of a saved admin guide. Checked them page by page for layout, margins on later pages, revealed content, code blocks and tables. The real browser print dialog was not exercised.
