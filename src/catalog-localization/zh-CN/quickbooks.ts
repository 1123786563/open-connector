import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "QuickBooks Online",
  description: "企业发票、费用、收付款与财务报表管理",
  auth: {
    oauth2: {
      fields: {
        environment: {
          label: "Environment",
          description:
            "Use production with Production keys, or sandbox with Development keys from https://developer.intuit.com/app/developer/myapps. Register this connector's callback URL in the app's Redirect URIs.",
        },
      },
    },
  },
};
