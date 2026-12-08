import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "NASA",
  description: "天文影像、近地天体与空间天气数据",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "DEMO_KEY",
      description:
        "NASA API 密钥，作为 api_key 查询参数传递给 api.nasa.gov 端点。从 NASA 开放 API 门户生成自己的密钥：https://api.nasa.gov/。",
    },
  },
};
