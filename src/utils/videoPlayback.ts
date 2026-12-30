// Honor the page's initial subtitle choice, even on browsers that ignore the default attribute.
// Initialize it once so viewers can switch the translation on or off during playback.
function prepareSubtitles(video: HTMLVideoElement) {
  const track = video.querySelector<HTMLTrackElement>('track[kind="subtitles"][default]');
  if (!track) return;
  const enable = () => {
    const visible = Array.from(video.textTracks).some((t) => t.mode === "showing");
    if (!visible) track.track.mode = "showing";
  };
  if (video.readyState >= HTMLMediaElement.HAVE_METADATA) enable();
  else video.addEventListener("loadedmetadata", enable, { once: true });
}

// Keep play() in the original tap handler. Waiting for metadata first can lose user activation.
export function preparePlayback(video: HTMLVideoElement, container: Element) {
  const help = container.querySelector<HTMLElement>("[data-playback-help]")!;
  const retry = help.querySelector("button")!;
  const source = Array.from(video.querySelectorAll("source")).find(
    (candidate) => !candidate.media || matchMedia(candidate.media).matches
  );
  if (source?.dataset.poster) video.poster = source.dataset.poster;
  // A newly imported dialog may not have selected a resource when the tap arrives.
  if (source && !video.currentSrc && !video.src) video.src = source.src;
  video.playsInline = true;
  prepareSubtitles(video);

  let timer: number | undefined;
  function offerHelp() {
    window.clearTimeout(timer);
    if (!video.isConnected || (!video.paused && video.readyState >= video.HAVE_FUTURE_DATA)) return;
    video.controls = true;
    help.hidden = false;
  }
  function watchStart() {
    window.clearTimeout(timer);
    timer = window.setTimeout(offerHelp, 4500);
  }
  video.addEventListener("waiting", watchStart);
  video.addEventListener("error", offerHelp);
  video.addEventListener("pause", () => window.clearTimeout(timer));
  video.addEventListener("playing", () => {
    window.clearTimeout(timer);
    help.hidden = true;
  });
  function play() {
    help.hidden = true;
    watchStart();
    video.play().catch(offerHelp);
  }
  retry.onclick = () => {
    if (video.error || video.networkState === video.NETWORK_NO_SOURCE) video.load();
    play();
    video.focus({ preventScroll: true });
  };
  return play;
}
