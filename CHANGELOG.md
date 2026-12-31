# Changelog
## 2.0.1 — 2026-12-31

- Start page: on computers with a visible scrollbar the page could slide a few pixels sideways, because the wide picture band and the "Did you know" band were as wide as the window plus the scrollbar. The page now stays still.
## 2.0.0 — 2026-12-29

- New name: Interactive Brain Lab.
- New look, "the brain museum": painted plates for the first page, all 15 lessons and every room; plum ink on blush paper; the simulations and the 3D brain sit in dark aubergine viewports.
- Start page: a gallery of lessons instead of one very long page. One lesson is open at a time, with its picture, the lessons before and after it, and its own address (#start/l3). Finished lessons are marked and the next one is suggested.
- The menu fits on one line; the notebook and the library open from the foot of the page on phones.
- Fonts are served from this site (Bricolage Grotesque, Be Vietnam Pro).
## 1.11.0 — 2026-12-26

- Vietnamese: the Programming brain tab is now translated in full (the five cards, the table of 13 studies, the ten task descriptions, the region labels of the side-view map, the load bars and the chart). Study names and the reading list stay as published. The line that said the tab was kept in English is gone.
## 1.10.2 — 2026-12-26

- Phones: on the Live brain tab the scenario list was wider than the screen in Vietnamese; it now stays inside it.
- Vietnamese: the browser tab title follows the page language, and the Programming brain tab says why it is kept in English.
## 1.10.1 — 2026-12-26

- Live brain: the caption over the 3D view broke into one word per line where a term was underlined. Underlined terms now always stay in the line, and the caption is left without underlines.
## 1.10.0 — 2026-12-25

- 3D brain rebuilt to real proportions: about 17 cm long, 14 cm wide and 10 cm tall (it was too tall and narrow). The frontal lobe now has its own underside, the temporal lobe hangs below it with a temporal pole, the folds are narrow winding grooves between rounded ridges, and the brainstem is one turned shape (midbrain, pons, medulla) instead of a cylinder and a ball.
- Left and right corrected. The model was a mirror image: the hemisphere labelled "left" was drawn as a right hemisphere. Left is now on the viewer's right when the brain is seen from the front, the language areas sit on the true left, and the L/R letters of the orientation gizmo were swapped to match.
- Live brain: the cortex is a clear, cool glass shell, so the deep structures and the activity glow read cleanly.
- New pictures, all rendered from the site's own 3D model: the home page shows the model instead of the glowing outline; the side-view maps of the Language class and the Programming brain use a side render in place of the hand-drawn blob, with the areas placed on the right gyri; the logo, favicon, app icons and sharing image use a flat drawing traced from the same model.
- Words explained in place: the first time a technical term appears in a card it gets a dotted underline; tap or hover for the plain-language definition (js/terms.js). The Jargon buster gained 28 entries (lobes, hemisphere, Broca's and Wernicke's areas, insula, receptor, ion, hormone, brain waves, REM sleep, body clock, lesion, replay, fMRI, stroke and more) and is sorted alphabetically in both languages.
- Plainer wording: view buttons say "Left side", "From above", "Cut in half" (the anatomical word stays in the tooltip); the orientation key says front, back, top, bottom; a few stiff Vietnamese phrases were rewritten.
- Phones: the whole 3D brain stays in view on narrow screens.
## 1.9.0 — 2026-12-25

- Content review of all 15 lessons, the quiz, the glossary, the "Did you know" facts, the brain map and the 32 live-brain scenarios, in English and Vietnamese: about 60 statements tightened where the text said more than the evidence does (see docs/REVIEW.md). Examples: adult neurogenesis in humans is described as debated; the "sleep washes the brain" and "synapses shrink at night" findings are marked as mouse studies; the weeks-long delay of antidepressants is given as the leading explanation, not a fact; meditation no longer claims a thicker cortex; the caffeine example now matches its half-life (noon coffee, a quarter left at 23:00); meal satiety hormones are CCK, GLP-1 and PYY, not leptin.
- Icons: the emoji in buttons, headings, badges and the research-bench menu are replaced by line icons in the text colour (js/icons.js, shapes from Lucide), so the interface looks the same on every device. The three-colour gradient on the headline and wordmark is now the plain accent colour.
- Vietnamese: figure titles, legends and axis labels drawn on canvases now follow the page language (a `chart` dictionary applied to canvas text), and the remaining English read-outs are translated: neuron, synapse and network read-outs, the STDP note, the brain-map legend, sulcus labels and scale note, the find-the-region game and the practice-simulator results. The Programming brain tab stays in English.
- Footer: the version line no longer replaces the links to HaiEduTech, the coding lab and the source code; both are shown, in both languages.
- Phones: the Network, Brain map, Live brain and Programming brain tabs no longer run wider than the screen. Long figure titles shrink to fit, and on short charts the legend is left out when it would sit on top of the title.
## 1.8.0 — 2026-12-16

- New home: brain.haiedutech.com, part of HaiEduTech (CNAME, canonical address, sitemap, robots, 404 page).
- Start here opens with a hero: what the lab is, three entry points (Start the lessons, Watch the live brain, Research bench), key numbers, and a path for students, teachers and researchers. Animated neuron-network artwork drawn in SVG; motion is switched off for reduced-motion users. Fully translated into Vietnamese.
- three.js 0.160.0 is now served from the site itself (js/vendor/three), so the 3D brain loads faster and does not depend on a CDN. Opened as a local file, the page still uses the CDN copy.
- Search and sharing: page description, Open Graph and Twitter card with a 1200×630 preview image, structured data (WebApplication), favicon, app icons and a web app manifest.
- Header link back to HaiEduTech; footer links to HaiEduTech, the coding lab and the source code. On phones the header no longer stays pinned, so lessons get the whole screen.
## 1.7.0 — 2026-11-23

- New tab 9, Research bench: nine tools that each reproduce a published result, compare with theory and export CSV. Associative memory (Hopfield 1982), synaptic competition under STDP (Song, Miller & Abbott 2000), dopamine and TD learning (Schultz, Dayan & Montague 1997), drift-diffusion decisions (Ratcliff 1978), Wilson–Cowan rhythms (1972), Kuramoto synchronisation (1975), Hodgkin–Huxley bistability with on and off switching (Guttman, Lewis & Rinzel 1980), a spike-train analyser that reads your own CSV, and a study planner with clustered designs.
- 27 automatic bench checks against theoretical or published values.
- Network tab: mean-field (Siegert) prediction of the Brunel network's firing rate shown beside the simulated rate.
- Neuron tab: export of the current run as a standard-library Python script; verified to reproduce the browser's spike times.
- Reference library grown by 52 sources; bench fully translated into Vietnamese; deep links `#bench/<tool>`; key `9`.
- Charts: tick labels no longer collide with axis labels.

## 1.6.0 — 2026-11-04

- Network tab: Brunel (2000) sparse LIF network at the paper’s size (12 500 neurons, 15.6 million synapses) as a second model, with regime diagram, the paper’s four example parameter sets, and CV(ISI) readout; adaptive LFP scale.
- Seeded random numbers for all network runs (seed in the UI and in CSV headers).
- Neuron tab: Izhikevich phase plane with nullclines, equations panel with current parameters, and a validation suite of 12 checks against textbook values.
- Methods document extended (sections 3b–3d).

## 1.5.0 — 2026-11-04

- Research tools: lab notebook with context stamps and Markdown/JSON export (key `n`); CSV export of neuron traces, network spikes and LFP; reference library of 79 sources with search links (key `l`).
- Accuracy: three claims in the everyday scenarios tightened (cocktail-party name detection happens in about a third of listeners; the blood-glucose explanation of "hangry" is debated; observed pain engages somatosensory cortex much less, not "not at all").

## 1.4.0 — 2026-10-20

- Modules now connect: lesions made in the Brain map can be applied to the Live brain (tick "apply lesions"); affected regions go dark, their signal flows stop, and the step explains the predicted deficit (patient H.M. style experiments).
- Each scenario opens with a prediction question (which region is active in step 1?) so the tool practises the retrieval it preaches.
- Scenario menu grouped into Learning & memory, Emotions & body, Everyday life, Language learning, Programming.
- Network tab: drug and state presets (normal, caffeine, benzodiazepine/alcohol, anaesthetic, ketamine, seizure) with one-line mechanisms.
- Simulation review recorded in docs/REVIEW.md.

## 1.3.0 — 2026-10-20

- Twelve new live-brain scenarios in both languages (decision, exam stress, phone while studying, social media, pain, insight, reading a novel, cocktail-party attention, hunger, empathy, habits, smell and memory), with five new brain nodes (orbitofrontal cortex, temporoparietal junction, right anterior temporal lobe, olfactory cortex, nose).
- Second Vietnamese review of the lessons file: phrasing polished in seven places.

## 1.2.2 — 2026-10-20

- Vietnamese translation reviewed line by line: standard anatomical terms (hạch hạnh nhân, cúc tận cùng, vi bào đệm, dòng rò, mặt cắt giữa), one mistranslation fixed ("Rửa não" → "Làm sạch não"), "lấy mẫu" (sampling) replaced by "lấy ra các mẫu đã học" (retrieval), slang removed, the Live brain tab renamed "Não hoạt động", and a dozen awkward phrasings smoothed.

## 1.2.1 — 2026-10-20

- Fixed: the EN | VI toggle did not reload the page when the address ended in a `#tab` fragment, so the language only changed after a manual refresh.
- Fixed: the Replay button at the end of a live scenario threw an error (a local variable shadowed the translation function).

## 1.2.0 — 2026-10-20

- Renamed to HaiBrainLab (title, wordmark, About, footer, exports, docs, citation).
- Full content review in both languages; nine corrections recorded in `docs/REVIEW.md` (synapse-count comparison, axon length, neurons at birth, Alzheimer's onset region, amygdala latency, consolidation timescale, flow-state claims, ageing-brain advice, three citation details).

## 1.1.0 — 2026-10-20

- English / Vietnamese language switch (EN | VI in the header, remembered; `?lang=vi` also works). Vietnamese covers the interface, the whole Start here tab, glossary, quiz, brain map, all 20 live scenarios and the Language class. The Programming brain tab stays in English.
- Translation files: `js/i18n.vi.js`, `js/i18n.vi.lessons.js`, `js/i18n.vi.scenarios.js`.


## 1.0.0 — 2026-10-20

- Project restructured: `css/app.css`, `js/app.js`, inline 3D module, `docs/METHODS.md`, `LICENSE` (MIT), `CITATION.cff`.
- Deep links (`#neuron`, `#live/code_ai`), keyboard shortcuts (0–8 for tabs, `g` glossary, `?` About), last tab remembered.
- PNG export on every chart; screenshot buttons on both 3D views.
- About dialog with methods summary, references, shortcuts and version.
- "Find paper" links on every cited study in the Programming brain tab.
- Print stylesheet for the lessons; reduced-motion support; tab roles for assistive technology.
- Programming brain tab: five scenarios, task-by-expertise network diagram, cost-of-easy-answers model, evidence table, study design.

## 0.9 — 2026-10-19

- Start here: 15 beginner lessons, quick checks, progress and badges, facts, glossary and Jargon buster.
- Language class: timeline, equal-time practice simulator, class word test, presentation mode.
- Live brain: 13 animated scenarios with synapse close-up, neurochemistry and EEG panels.
- Brain map: procedural 3D brain with sulci, functional areas, medial cut, gizmo, scale bar, find-the-region game.
- Graphics pass: shared chart engine, membrane ion-channel animation, redrawn synapse, four explanatory figures.
- Fixed per-frame canvas resizing on fractional device pixel ratios (125% display scaling).

## 0.1 — 2026-10-19

- First version: Neuron, Synapse, Network, Brain map (2D), Quiz.
