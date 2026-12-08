import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Lattice",
  description: "员工绩效管理与组织目标跟踪",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "lattice_api_key",
      description:
        "Lattice API 密钥，作为 Bearer 令牌发送。在 Lattice 管理仪表板中查看和管理 API 密钥：https://developers.lattice.com/docs/authentication-1。",
    },
  },
};
