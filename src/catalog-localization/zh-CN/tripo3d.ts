import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Tripo3D",
  description: "使用 Tripo3D 从文本、单张图片或多视图生成 3D 模型",
  auth: {
    api_key: {
      label: "Tripo API Key",
      placeholder: "输入你的 Tripo API Key",
      description: "在 https://developers.tripo3d.ai/en/keys 创建 Tripo API Key，然后粘贴到此处。",
    },
  },
};
