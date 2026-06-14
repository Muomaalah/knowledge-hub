#!/bin/zsh
# NotebookLM leg of the Marrow document pipeline.
# Usage:
#   nlm-pipeline.sh setup   <title> <pdf-path>          -> creates notebook, adds the PDF source
#   nlm-pipeline.sh research <query...>                 -> kicks off DEEP web research (background, ~5-15 min)
#   nlm-pipeline.sh import                              -> waits for research + imports all found sources
#   nlm-pipeline.sh mine     <out.md> <q1> [q2] ...     -> asks the notebook questions, appends answers to out.md
#   nlm-pipeline.sh artifacts                           -> starts mind-map + infographic + slide-deck + briefing report
#   nlm-pipeline.sh download <assets-dir>               -> waits + downloads all four artifacts into assets-dir
#
# The downloaded artifacts then flow into Marrow:
#   mind-map.json   -> converted into the resource's interactive mind map
#   infographic.png -> an {type:"image"} block / study-material asset
#   slides.pdf      -> "Study materials" asset chip on the resource page
#   report.md       -> extra research context for Claude's authoring agents
export PATH="$HOME/bin:$HOME/.local/bin:$PATH"
set -e
cmd="$1"; shift || true

case "$cmd" in
  setup)
    title="$1"; pdf="$2"
    nb_id=$(notebooklm create "$title" 2>&1 | grep -oE '[0-9a-f]{8}-[0-9a-f-]{27,}' | head -1)
    notebooklm use "$nb_id"
    notebooklm source add "$pdf"
    notebooklm source list
    ;;
  research)
    notebooklm source add-research "$*" --mode deep --no-wait
    notebooklm research status
    ;;
  import)
    notebooklm research wait --import-all
    notebooklm source list
    ;;
  mine)
    out="$1"; shift
    for q in "$@"; do
      echo "\n\n## Q: $q\n" >> "$out"
      notebooklm ask "$q" >> "$out"
    done
    echo "mined -> $out"
    ;;
  artifacts)
    notebooklm generate mind-map
    notebooklm generate infographic --orientation landscape --detail detailed --retry 2 || true
    notebooklm generate slide-deck --format detailed --retry 2 || true
    notebooklm generate report --format briefing-doc --retry 2 || true
    notebooklm artifact list
    ;;
  download)
    dir="$1"; mkdir -p "$dir"
    notebooklm download mind-map "$dir/mind-map.json" || true
    notebooklm download infographic "$dir/infographic.png" || true
    notebooklm download slide-deck "$dir/slides.pdf" || true
    notebooklm download report "$dir/report.md" || true
    ls -la "$dir"
    ;;
  *)
    echo "unknown stage: $cmd"; exit 1 ;;
esac
