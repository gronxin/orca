# Encore · 安可

A dark Orca theme with pink neon, violet stage lighting, and a matching terminal palette.
This checkout adds the theme's chrome finish and decorative sidebar spectrum; older Orca builds
can use the palette but will not draw those finishes. Text sizes, keyboard controls, and
host-owned security surfaces retain Orca's standard behavior. Reduce visual effects removes
the finishes and spectrum while keeping the palette. The decorative spectrum pulses at staggered
rates; Reduce motion keeps it still. It does not listen to audio or represent actual activity.

Install from this checkout:

```sh
orca-dev plugin install ./examples/plugins/encore --json
```

Select **Encore · 安可** in Settings → Appearance for the dark app and terminal themes.
Use dark mode to keep this look active, or system mode to follow your system's light/dark preference.
Selecting another app theme removes the Encore finishes.

Validate edits with `orca-dev plugin validate ./examples/plugins/encore --json`.
This plugin contains only theme data; it requests no capabilities and executes no code.
