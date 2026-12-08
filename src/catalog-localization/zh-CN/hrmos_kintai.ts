import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "HRMOS 勤怠",
  description: "员工考勤、工时跟踪与人员档案管理",
  auth: {
    api_key: {
      label: "Secret Key（API 密钥）",
      description:
        "需要 HRMOS 勤怠付费套餐。在系统管理 > 系统设置 > API KEY 中生成 Secret Key。密钥有效期为三个月，请到期前生成新密钥并更新连接；若入口未显示，请联系 HRMOS 支持。说明：https://atdguide.hrmos.co/hc/ja/articles/58758614047769",
    },
  },
};
