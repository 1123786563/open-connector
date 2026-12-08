import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Excel",
  description: "电子表格工作簿、数据表与公式计算",
  auth: {
    oauth2: {
      fields: {
        tenant: {
          label: "租户",
          placeholder: "common",
          description: "要使用的 Microsoft 标识平台租户段，例如 common、organizations、consumers 或特定的租户 ID。",
        },
      },
    },
  },
};
