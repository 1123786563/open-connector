import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Pi-hole",
  description: "全网 DNS 过滤与指定域名拦截",
  auth: {
    api_key: {
      label: "应用密码",
      placeholder: "PI_HOLE_APP_PASSWORD",
      description: "Pi-hole 应用密码。请在设置 > 所有设置 > API 下创建：https://docs.pi-hole.net/api/。",
    },
  },
};
