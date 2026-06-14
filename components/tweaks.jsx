/* Tweaks panel for Marrow — study mode, reading comfort, scheduling pace. */
const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "theme": "paper",
  "readScale": 1,
  "serif": "Newsreader",
  "newPerDay": 12
}/*EDITMODE-END*/;

const SERIF_STACKS = {
  "Newsreader": '"Newsreader", Georgia, serif',
  "Source Serif 4": '"Source Serif 4", Georgia, serif',
  "Spectral": '"Spectral", Georgia, serif'
};

function MarrowTweaks({ t, setTweak }) {
  return (
    <TweaksPanel>
      <TweakSection label="Study mode" />
      <TweakRadio label="Theme" value={t.theme} options={["paper", "dark"]}
        onChange={(v) => setTweak("theme", v)} />
      <TweakSection label="Reading comfort" />
      <TweakSlider label="Text size" value={t.readScale} min={0.85} max={1.35} step={0.05}
        unit="×" onChange={(v) => setTweak("readScale", v)} />
      <TweakSelect label="Reading font" value={t.serif}
        options={Object.keys(SERIF_STACKS)} onChange={(v) => setTweak("serif", v)} />
      <TweakSection label="Scheduling" />
      <TweakSlider label="New cards / day" value={t.newPerDay} min={4} max={30} step={1}
        onChange={(v) => setTweak("newPerDay", v)} />
    </TweaksPanel>
  );
}
window.MarrowTweaks = MarrowTweaks;
window.TWEAK_DEFAULTS = TWEAK_DEFAULTS;
window.SERIF_STACKS = SERIF_STACKS;