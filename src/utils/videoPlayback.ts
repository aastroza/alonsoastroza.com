// Honor the page's initial subtitle choice, even on browsers that ignore the default attribute.
// Initialize it once so viewers can switch the translation on or off during playback.
export function prepareSubtitles(video: HTMLVideoElement) {
  const track = video.querySelector<HTMLTrackElement>('track[kind="subtitles"][default]');
  if (!track) return;
  const enable = () => {
    const visible = Array.from(video.textTracks).some((t) => t.mode === "showing");
    if (!visible) track.track.mode = "showing";
  };
  if (video.readyState >= HTMLMediaElement.HAVE_METADATA) enable();
  else video.addEventListener("loadedmetadata", enable, { once: true });
}
