# React Bits Animations & Visual Effects

This directory is designated for **React Bits** animations, interactive canvas backgrounds, and visual effect components.

## Configuration
The project is configured to resolve React Bits components directly through the `shadcn` CLI:

- **Registry**: Configured in `components.json` via `@react-bits`: `https://reactbits.dev/r/{name}.json`
- **Animation Engine**: `motion` / `framer-motion` and `gsap` with `@gsap/react` are installed and ready.

## Adding Components
To add any React Bits component using JavaScript and Tailwind CSS:

```bash
npx shadcn@latest add @react-bits/<ComponentName>-JS-TW
```

### Examples:
- Split Text: `npx shadcn@latest add @react-bits/SplitText-JS-TW`
- Blur Text: `npx shadcn@latest add @react-bits/BlurText-JS-TW`
- Decrypted Text: `npx shadcn@latest add @react-bits/DecryptedText-JS-TW`
- Particles Background: `npx shadcn@latest add @react-bits/Particles-JS-TW`
