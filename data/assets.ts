export const VIDEO_ASSETS = {
  video01: "/assets/Video-01.mp4",
  video02: "/assets/Video-02.mp4",
  video03: "/assets/Video-03.mp4",
  video04: "/assets/Video-04.mp4",
  video05: "/assets/Video-05.mp4",
} as const;

export const ALL_VIDEOS = [
  VIDEO_ASSETS.video01,
  VIDEO_ASSETS.video02,
  VIDEO_ASSETS.video03,
  VIDEO_ASSETS.video04,
  VIDEO_ASSETS.video05,
] as const;

export const getVideoByIndex = (index: number): string =>
  ALL_VIDEOS[index % ALL_VIDEOS.length];
