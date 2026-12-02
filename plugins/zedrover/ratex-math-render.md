RaTeX renders LaTeX formulas in Zentlink conversations. Inline and display math in assistant and user messages is drawn as typeset formulas, and copying a selection gives back the original TeX. The manifest targets Zentlink 0.13.0 or newer, with no upper version bound.

Rendering happens on the web client only. The daemon turns each formula into drawing instructions using the plugin's bundled `ratex-wasm` module, and the web client draws them with bundled math fonts, so nothing is fetched from a CDN. Native iOS and Android clients show the TeX source instead. Formulas over 4096 characters are rejected.

A message that contains a complete formula is displayed by the plugin's own limited Markdown renderer instead of Zentlink's. It is not a full CommonMark implementation, and images appear as their label and URL without being fetched. Messages without a formula keep Zentlink's renderer.

On web, clicking a Markdown file link or an inline code path such as `client/message.tsx:105` asks Zentlink to open that file. Relative paths resolve against the agent’s working directory. Bare filenames in inline code remain plain code. File opening depends on Zentlink’s workspace pane internals and is unavailable on native clients or outside a workspace pane.

On web and desktop, formula messages follow the content and code text sizes set in Zentlink's Appearance settings, which the plugin reads from the app settings stored in the browser. Native clients keep Zentlink's defaults: 16px text on iOS and Android, with platform-specific heading and code sizes.

A scratchpad, opened from the RaTeX sidebar entry or workspace panel, lets you type TeX and preview it inline or as a display formula.

*This plugin entry was imported from [paseo.cafe](https://paseo.cafe/plugins/ratex-formula).*
