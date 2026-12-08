import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Garmin Connect",
  description: "读取 Garmin 运动记录、睡眠、心率和每日健康数据。",
  auth: {
    api_key: {
      label: "Personal API Key",
      placeholder: "GARMIN_CONNECT_API_KEY",
      description:
        "Create a Personal API Key at https://connect.garmin.com/app/settings/personalApiToken for your own Garmin account.",
    },
  },
};
