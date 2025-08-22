# AI Playground

This repository contains a front‑end prototype of an AI playground built using **Next.js**, **React**, **TypeScript**, and **Tailwind CSS**.  It exposes a simple interface that lets users pick a model, adjust parameters, enter a prompt, see the conversation history, and view a summarised output.

## Research

Several popular AI interfaces were reviewed to identify core features:

- **OpenAI Playground** – clean multi‑panel layout with model selector, adjustable temperature and max‑tokens, prompt editor, and result viewer.
- **Perplexity AI / Claude UI** – persistent conversation history, clear separation between user prompts and AI responses, and copy/download actions on responses.
- **Microsoft Copilot Lab** – accessible design with dark/light themes and parameter inputs that respond to mobile breakpoints.

Common features distilled from these interfaces include a model selector, parameter controls (temperature and max tokens), prompt editing, conversation history, summarised output, and theme toggling.

## Design

The UI is organised into three columns:

1. **Sidebar** – Contains the model selector and parameter sliders grouped under a *Parameters* heading.  The sliders display their numeric ranges underneath for clarity.
2. **Chat Area** – A scrollable region showing question (Q) and answer (A) cards.  A prompt input at the bottom lets users send new prompts; pressing **Enter** or clicking *Send* submits the prompt.  Each assistant response is automatically summarised into the output panel.
3. **Output Panel** – Displays a numbered list of bullet points summarising the assistant responses.  Each list item includes buttons to copy the response text to the clipboard or download it as a JSON file.

A header across the top displays the app title and includes a **ThemeToggle** button that switches between light and dark modes.  The `dark` class is applied to the `html` element and persisted in `localStorage` to remember the user’s preference.

Tailwind CSS provides utility classes for spacing, colours, and responsive breakpoints.  The dark mode palette uses a deep charcoal background with lighter panels and vibrant blue accents.  Light mode uses white backgrounds with dark text.

## Development

- **Framework & Strict Mode** – The project uses Next.js with functional React components written in TypeScript.  The compiler is configured in `tsconfig.json` with strict type checking enabled.
- **Styling** – Tailwind CSS is configured in `tailwind.config.js` with `darkMode: 'class'` to support manual theme switching.  Global styles in `styles/globals.css` set base backgrounds and colours for light and dark modes.
- **Model Selector & Parameters** – The `ModelSelector` component renders a `<select>` with available models.  `ParameterSlider` is a reusable component that renders an `<input type="range">` with min, max and step values and displays the numeric range underneath.
- **State & Interactions** – The main page (`pages/index.tsx`) manages state for the model, temperature, max tokens, prompt, and conversation messages.  When a prompt is submitted, it creates a dummy assistant response and updates the message list.  The output panel summarises each assistant response by taking the first sentence.  Buttons allow copying the response or downloading it as a JSON file.
- **Theme Toggle** – The `ThemeToggle` component toggles the `dark` class on the root `html` element and stores the preference in `localStorage` so the theme persists across sessions.
- **Mock API** – Two API routes under `pages/api` return mock model names and templates.  These demonstrate how the UI could fetch data from a backend in the future.

### Known Limitations

- The assistant responses are generated locally as dummy text rather than by calling an actual AI model.  Integrating a real model would require backend logic and authentication.
- Parameter values (temperature, max tokens) are not used by the dummy responses; they are placeholders for future integration.
- The summarisation logic simply extracts the first sentence of each assistant response.  More sophisticated summarisation could be implemented.

### Running Locally

Ensure you have Node.js installed.  Then install dependencies and start the development server:

```bash
npm install
npm run dev
```

The app will be available at `http://localhost:3000`.

## License

This project is provided for demonstration purposes only and carries no warranty.