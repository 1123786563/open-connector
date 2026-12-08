import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "GetYouTubeTranscript",
  description: "YouTube 视频发现与字幕获取",
  auth: {
    api_key: {
      label: "API Key",
      description:
        "Create a GetYouTubeTranscript API key at https://getyoutubetranscript.com/dashboard. Requests use Bearer authentication.",
    },
  },
};
