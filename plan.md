# Plan — Upgrade Oat & Mill App with Expo Skills

## Stage 1 — Install Expo skills
- `bunx skills add expo/skills` (or npx equivalent); locate installed SKILL.md files.

## Stage 2 — Read relevant skills (progressive)
- `expo-upgrade` — SDK upgrade procedure, deprecated package replacement, cache clearing (CORE)
- `expo-router` — modern file-based navigation migration (React Navigation → Expo Router)
- `expo-project-structure` / `expo-native-ui` — adopt only where low-risk/beneficial

## Stage 3 — Upgrade implementation (coder subagent)
- Bump Expo SDK to latest + all deps to SDK-compatible versions (react, react-native, reanimated, gesture-handler, svg, blur, linear-gradient, safe-area-context, etc.)
- Replace deprecated APIs/packages per expo-upgrade guidance
- Migrate navigation to Expo Router (file-based routes: home / product / cart modal) per expo-router skill
- Verify: npm install, tsc --noEmit, expo export bundle

## Stage 4 — Review & deliver
- Reviewer pass; fix; re-zip deliverable.
