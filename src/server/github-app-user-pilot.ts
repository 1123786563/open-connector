import {
  type CustomProvider,
  defineOAuthProviderExecutors,
  defineProviderAction,
  ProviderRequestError,
  s,
} from "../provider.ts";
import { z } from "zod";

export const service = "github_app_user_pilot";
const userToken = z.string().startsWith("ghu_");
const tokenResponse = z.object({
  access_token: userToken,
  token_type: z.string().regex(/^bearer$/i),
  expires_in: z.number().int().positive().max(28_800),
  scope: z.literal("").optional(),
});
const githubId = z.number().int().positive().max(Number.MAX_SAFE_INTEGER);
const githubUser = z.object({ id: githubId, login: z.string().min(1) });

class PilotAccessDenied extends ProviderRequestError {
  constructor(message: string) {
    super(403, message);
  }
}

const installation = z.object({
  id: githubId,
  app_id: githubId,
  suspended_at: z.null(),
  repository_selection: z.literal("selected"),
  permissions: z.union([
    z.strictObject({
      issues: z.literal("write"),
      metadata: z.literal("read").optional(),
    }),
    z.strictObject({
      issues: z.literal("write"),
      metadata: z.literal("read").optional(),
      pull_requests: z.literal("read"),
      checks: z.literal("read"),
      statuses: z.literal("read").optional(),
      contents: z.literal("read").optional(),
    }),
  ]),
});
const repository = z.object({
  id: githubId,
  node_id: z.string().min(1),
  name: z
    .string()
    .regex(/^[\w.-]+$/)
    .refine((name) => name !== "." && name !== ".."),
  owner: z.object({ login: z.string().regex(/^[\w-]+$/) }),
  has_issues: z.literal(true),
  archived: z.literal(false),
});
const issueInput = z.strictObject({
  repositoryNodeId: z.string().min(1),
  githubUserId: githubId,
  title: z
    .string()
    .min(1)
    .max(256)
    .refine((title) => title.trim().length > 0),
  body: z.string().max(32_000).optional(),
});
const issuePayload = z.object({
  errors: z.never().optional(),
  data: z.object({
    createIssue: z.object({
      issue: z.object({
        databaseId: githubId,
        number: githubId,
        url: z.url(),
        repository: z.object({ id: z.string() }),
        author: z.object({ databaseId: githubId, login: z.string().min(1) }),
      }),
    }),
  }),
});
const verify = defineProviderAction(service, {
  name: "verify",
  description: "Verify the GitHub App user and selected pilot repository.",
  operationType: "read",
  inputSchema: s.object("Verification request", {
    installationId: s.optional(s.number("GitHub App installation ID")),
    repositoryId: s.optional(s.number("GitHub repository ID")),
  }),
  outputSchema: s.object("Verified GitHub access", {
    appId: s.number("GitHub App ID"),
    clientId: s.string("GitHub App client ID"),
    expiresAt: s.string("Credential expiry"),
    installationId: s.number("GitHub App installation ID"),
    user: s.object("GitHub user", {
      id: s.number("User ID"),
      login: s.string("Login"),
    }),
    repository: s.object("Pilot repository", {
      id: s.number("Repository ID"),
      node_id: s.string("GitHub repository node ID"),
      name: s.string("Repository name"),
      owner: s.object("Remote repository owner", {
        login: s.string("Owner login"),
      }),
      has_issues: s.boolean("Issues enabled"),
      archived: s.boolean("Archived"),
    }),
  }),
});
const read = defineProviderAction(service, {
  name: "read",
  description:
    "Read GitHub access and pull request checks for the selected pilot repository.",
  operationType: "read",
  inputSchema: s.object("Pilot GitHub read", {
    path: s.string("Read endpoint"),
  }),
  outputSchema: s.object("GitHub read result", {
    status: s.number("HTTP status"),
    result: s.optional(s.unknown("GitHub response")),
  }),
});
const page = /^(?:\?per_page=100&page=(?:[1-9]|10))?$/;
const pullReadPath =
  /^(?:pulls\/[1-9]\d*|branches\/[^/?#]+|rules\/branches\/[^/?#]+\?per_page=100&page=(?:[1-9]|10)|commits\/[a-f0-9]{40}\/(?:check-runs\?filter=latest&|statuses\?)per_page=100&page=(?:[1-9]|10))$/;

const createIssue = defineProviderAction(service, {
  name: "create_issue",
  description: "Create one reviewed issue in the selected pilot repository.",
  operationType: "write",
  inputSchema: s.object("Reviewed issue", {
    repositoryNodeId: s.string("GitHub repository node ID"),
    githubUserId: s.number("Approved GitHub user ID"),
    title: s.string("Issue title"),
    body: s.optional(s.string("Issue body")),
  }),
  outputSchema: s.object("Created issue", {
    id: s.number("GitHub issue ID"),
    number: s.number("Repository issue number"),
    htmlUrl: s.string("GitHub issue URL"),
    user: s.object("GitHub author", {
      id: s.number("User ID"),
      login: s.string("Login"),
    }),
  }),
});

const createPrComment = defineProviderAction(service, {
  name: "create_pr_comment",
  description:
    "Post one approved comment on a pull request in the pilot repository.",
  operationType: "write",
  inputSchema: s.object("Approved pull request comment", {
    repository: s.string("GitHub repository name"),
    repositoryId: s.number("GitHub repository ID"),
    repositoryNodeId: s.string("GitHub repository node ID"),
    installationId: s.number("GitHub App installation ID"),
    githubUserId: s.number("Approved GitHub user ID"),
    number: s.number("Pull request number"),
    head: s.string("Approved head SHA"),
    base: s.string("Approved base branch"),
    state: s.string("Approved pull request state"),
    expiresAtMs: s.optional(s.number("Approval deadline in Unix milliseconds")),
    body: s.string("Exact comment body"),
  }),
  outputSchema: s.object("Posted comment", {
    id: s.number("GitHub comment ID"),
    user: s.object("GitHub author", {
      id: s.number("User ID"),
      login: s.string("Login"),
    }),
  }),
});

const githubPrCommentInput = z.strictObject({
  repository: z.string().regex(/^[\w-]+\/[\w.-]+$/),
  repositoryId: githubId,
  repositoryNodeId: z.string().min(1),
  installationId: githubId,
  githubUserId: githubId,
  number: githubId,
  head: z.string().regex(/^[a-f0-9]{40}$/),
  base: z.string().min(1),
  state: z.enum(["open", "closed", "merged"]),
  expiresAtMs: z.number().int().optional(),
  body: z
    .string()
    .max(2000)
    .refine((body) => body.trim().length > 0),
});

const githubPrCommentResult = z.object({
  id: githubId,
  user: z.object({ id: githubId, login: z.string().min(1) }),
});

const pullTarget = z.object({
  number: githubId,
  head: z.object({ sha: z.string() }),
  base: z.object({ ref: z.string(), repo: z.object({ id: githubId }) }),
  state: z.enum(["open", "closed"]),
  merged: z.boolean(),
  locked: z.literal(false),
});
const commentPayload = githubPrCommentResult.extend({
  body: z.string(),
  issue_url: z.string(),
});
const repositoryWriteProof = z.object({
  id: githubId,
  permissions: z.object({ push: z.boolean() }),
});

export function createGitHubAppUserProvider(
  registration: {
    clientId: string;
    appId: number;
    installationId: number;
    repositoryId: number;
    additionalSources?: readonly {
      installationId: number;
      repositoryId: number;
    }[];
  },
  transport?: (url: string, init: RequestInit) => Promise<Response>,
): CustomProvider {
  const credentialBinding = z.object({
    appId: z.literal(registration.appId),
    clientId: z.literal(registration.clientId),
    installationId: z.literal(registration.installationId),
    repositoryId: z.literal(registration.repositoryId),
    expiresAt: z.iso.datetime(),
  });

  function verifyCredentialBinding(secret: unknown) {
    const parsed = credentialBinding.safeParse(secret);
    if (!parsed.success || Date.parse(parsed.data.expiresAt) <= Date.now())
      throw new PilotAccessDenied(
        "GitHub App pilot credential no longer matches the registration.",
      );
    return parsed.data;
  }

  async function githubApi(
    path: string,
    token: string,
    fetcher: typeof fetch,
    signal?: AbortSignal,
    payload?: unknown,
  ): Promise<unknown> {
    if (!userToken.safeParse(token).success)
      throw new ProviderRequestError(403, "GitHub App user token required.");
    const response = await (transport ?? fetcher)(
      `https://api.github.com${path}`,
      {
        method: payload === undefined ? "GET" : "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/vnd.github+json",
          "Content-Type": "application/json",
          "X-GitHub-Api-Version": "2022-11-28",
          "User-Agent": "OpenBot",
        },
        body: JSON.stringify(payload),
        signal,
        redirect: "error",
      },
    );
    if (!response.ok)
      throw new ProviderRequestError(
        response.status,
        "GitHub refused the request.",
      );
    return response.json();
  }

  const sources = [registration, ...(registration.additionalSources ?? [])];

  async function verifiedRepositories(
    request: (path: string) => Promise<unknown>,
  ) {
    const { installations } = z
      .object({ installations: z.array(z.unknown()) })
      .parse(await request("/user/installations?per_page=100"));
    const allowed = new Map<number, Set<number>>();
    for (const { installationId, repositoryId } of sources) {
      const ids = allowed.get(installationId) ?? new Set<number>();
      ids.add(repositoryId);
      allowed.set(installationId, ids);
    }
    const bindings: { repo: z.infer<typeof repository>; installed: z.infer<typeof installation> }[] = [];
    for (const row of installations) {
      const selected = installation.safeParse(row);
      if (!selected.success || selected.data.app_id !== registration.appId)
        continue;
      const installed = selected.data;
      const ids = allowed.get(installed.id);
      if (!ids) continue;
      const { repositories } = z
        .object({ repositories: z.array(z.unknown()) })
        .parse(
          await request(
            `/user/installations/${installed.id}/repositories?per_page=100`,
          ),
        );
      for (const row of repositories) {
        const candidate = repository.safeParse(row);
        if (candidate.success && ids.has(candidate.data.id))
          bindings.push({ repo: candidate.data, installed });
      }
    }
    // Use configuration order so onboarding stays stable when GitHub reorders results.
    return sources.flatMap(({ installationId, repositoryId }) =>
      bindings.filter(
        ({ repo, installed }) =>
          installed.id === installationId && repo.id === repositoryId,
      ),
    );
  }

  async function verifyRepository(
    request: (path: string) => Promise<unknown>,
    matches: (
      binding: Awaited<ReturnType<typeof verifiedRepositories>>[number],
    ) => boolean = () => true,
  ) {
    const binding = (await verifiedRepositories(request)).find(matches);
    if (!binding)
      throw new PilotAccessDenied(
        "GitHub repository access could not be verified.",
      );
    return binding;
  }

  return {
    definition: {
      service,
      displayName: "GitHub App user pilot",
      categories: ["Developer Tools"],
      authTypes: ["oauth2"],
      auth: [
        {
          type: "oauth2",
          authorizationUrl: "https://github.com/login/oauth/authorize",
          tokenUrl: "https://github.com/login/oauth/access_token",
          scopes: [],
          authorizationRequestFields: { scope: false },
          authorizationParams: {
            prompt: "select_account",
            allow_signup: "false",
          },
          pkce: { method: "S256" },
          tokenEndpointAuthMethod: "client_secret_post",
        },
      ],
      actions: [verify, createIssue, read, createPrComment],
    },
    load: async () => ({
      executors: defineOAuthProviderExecutors(service, {
        async verify(
          raw,
          { accessToken, accountId, providerSecret, fetcher, signal },
        ) {
          const binding = verifyCredentialBinding(providerSecret);
          const request = (path: string) =>
            githubApi(path, accessToken, fetcher, signal);
          const user = githubUser.parse(await request("/user"));
          if (String(user.id) !== accountId)
            throw new ProviderRequestError(403, "GitHub user changed.");
          const target = z
            .union([
              z.strictObject({
                installationId: githubId,
                repositoryId: githubId,
              }),
              z.strictObject({}),
            ])
            .parse(raw);
          const { repo, installed } = await verifyRepository(
            request,
            ({ repo, installed }) =>
              !("installationId" in target) ||
              (installed.id === target.installationId &&
                repo.id === target.repositoryId),
          );
          return {
            appId: registration.appId,
            clientId: registration.clientId,
            expiresAt: binding.expiresAt,
            installationId: installed.id,
            user,
            repository: repo,
          };
        },
        async read(
          raw,
          { accessToken, accountId, providerSecret, fetcher, signal },
        ) {
          const { path } = z
            .strictObject({ path: z.string().max(2048) })
            .parse(raw);
          const request = (endpoint: string) =>
            githubApi(endpoint, accessToken, fetcher, signal);
          try {
            verifyCredentialBinding(providerSecret);
            const user = githubUser.parse(await request("/user"));
            if (String(user.id) !== accountId) return { status: 401 };
            if (path === "/user") return { status: 200, result: user };

            const bindings = await verifiedRepositories(request);
            const [pathname, query] = path.split("?", 2);
            if (
              page.test(query === undefined ? "" : `?${query}`) &&
              path.indexOf("?") === path.lastIndexOf("?")
            ) {
              if (pathname === "/user/installations") {
                const installations = Array.from(
                  new Map(
                    bindings.map(({ installed }) => [installed.id, installed]),
                  ).values(),
                );
                return {
                  status: 200,
                  result: { installations, total_count: installations.length },
                };
              }
              const selected =
                /^\/user\/installations\/([1-9]\d*)\/repositories$/.exec(
                  pathname ?? "",
                );
              if (selected) {
                const repositories = bindings.flatMap(({ repo, installed }) =>
                  String(installed.id) === selected[1] ? [repo] : [],
                );
                return {
                  status: 200,
                  result: { repositories, total_count: repositories.length },
                };
              }
            }

            const requested = path.toLowerCase();
            const binding = bindings.find(({ repo }) => {
              const base =
                `/repos/${repo.owner.login}/${repo.name}`.toLowerCase();
              return requested === base || requested.startsWith(`${base}/`);
            });
            if (!binding) return { status: 404 };
            const { repo } = binding;
            const repositoryPath = `/repos/${repo.owner.login}/${repo.name}`;
            if (path.toLowerCase() === repositoryPath.toLowerCase()) {
              const proof = repositoryWriteProof.parse(
                await request(repositoryPath),
              );
              return proof.id === repo.id
                ? { status: 200, result: proof }
                : { status: 404 };
            }
            const prefix = `${repositoryPath}/`;
            if (!path.toLowerCase().startsWith(prefix.toLowerCase()))
              return { status: 404 };
            const relative = path.slice(prefix.length);
            if (
              !pullReadPath.test(relative) ||
              /[\\\s]/.test(relative) ||
              new URL(path, "https://api.github.com").pathname !== pathname
            )
              return { status: 404 };
            return {
              status: 200,
              result: await request(`${prefix}${relative}`),
            };
          } catch (error) {
            if (!(error instanceof ProviderRequestError)) throw error;
            return {
              status: error instanceof PilotAccessDenied ? 404 : error.status,
            };
          }
        },
        async create_pr_comment(
          raw,
          { accessToken, accountId, providerSecret, fetcher, signal },
        ) {
          verifyCredentialBinding(providerSecret);
          const input = githubPrCommentInput.parse(raw);
          const request = (path: string, payload?: unknown) =>
            githubApi(path, accessToken, fetcher, signal, payload);
          const user = githubUser.parse(await request("/user"));
          if (user.id !== input.githubUserId || String(user.id) !== accountId)
            throw new PilotAccessDenied(
              "GitHub user differs from the approved author.",
            );

          const { repo, installed } = await verifyRepository(
            request,
            ({ repo, installed }) =>
              installed.id === input.installationId &&
              repo.id === input.repositoryId,
          );
          const name = `${repo.owner.login}/${repo.name}`;
          if (
            !("pull_requests" in installed.permissions) ||
            installed.id !== input.installationId ||
            repo.id !== input.repositoryId ||
            repo.node_id !== input.repositoryNodeId ||
            name.toLowerCase() !== input.repository.toLowerCase()
          )
            throw new PilotAccessDenied(
              "The approved GitHub pull request is outside the pilot.",
            );

          const path = `/repos/${name}`;
          const current = pullTarget.safeParse(
            await request(`${path}/pulls/${input.number}`),
          );
          if (
            !current.success ||
            current.data.number !== input.number ||
            current.data.base.repo.id !== repo.id ||
            current.data.base.ref !== input.base ||
            current.data.head.sha !== input.head ||
            (current.data.merged ? "merged" : current.data.state) !==
              input.state
          )
            throw new PilotAccessDenied(
              "The approved GitHub pull request changed.",
            );

          if (
            input.expiresAtMs !== undefined &&
            input.expiresAtMs <= Date.now()
          )
            throw new PilotAccessDenied("The approval deadline expired.");
          const issuePath = `${path}/issues/${input.number}`;
          const result = commentPayload.parse(
            await request(`${issuePath}/comments`, { body: input.body }),
          );
          if (
            result.user.id !== user.id ||
            result.body !== input.body ||
            result.issue_url.toLowerCase() !==
              `https://api.github.com${issuePath}`.toLowerCase()
          )
            throw new ProviderRequestError(
              502,
              "GitHub did not confirm the comment content, destination and author.",
            );
          return githubPrCommentResult.parse(result);
        },
        async create_issue(
          raw,
          { accessToken, accountId, providerSecret, fetcher, signal },
        ) {
          verifyCredentialBinding(providerSecret);
          const input = issueInput.parse(raw);
          const request = (path: string, payload?: unknown) =>
            githubApi(path, accessToken, fetcher, signal, payload);
          const user = githubUser.parse(await request("/user"));
          if (user.id !== input.githubUserId || String(user.id) !== accountId)
            throw new ProviderRequestError(
              403,
              "GitHub user differs from the approved author.",
            );
          await verifyRepository(
            request,
            ({ repo }) => repo.node_id === input.repositoryNodeId,
          );
          const { repositoryNodeId, title, body } = input;
          const { data } = issuePayload.parse(
            await request("/graphql", {
              query:
                "mutation($input: CreateIssueInput!) { createIssue(input: $input) { issue { databaseId number url repository { id } author { login ... on User { databaseId } } } } }",
              variables: {
                input: { repositoryId: repositoryNodeId, title, body },
              },
            }),
          );
          const issue = data.createIssue.issue;
          if (
            issue.repository.id !== repositoryNodeId ||
            issue.author.databaseId !== user.id
          )
            throw new ProviderRequestError(
              502,
              "GitHub did not confirm the issue repository and author.",
            );
          return {
            id: issue.databaseId,
            number: issue.number,
            htmlUrl: issue.url,
            user: { id: issue.author.databaseId, login: issue.author.login },
          };
        },
      }),
      oauth: {
        async exchangeCode(input) {
          if (
            input.clientConfig.clientId !== registration.clientId ||
            !input.codeVerifier
          )
            throw input.createError(
              "GitHub App registration or PKCE could not be verified.",
            );
          const exchangeTimeout = AbortSignal.timeout(15_000);
          const response = await (transport ?? input.fetcher)(
            "https://github.com/login/oauth/access_token",
            {
              method: "POST",
              headers: {
                Accept: "application/json",
                "Content-Type": "application/x-www-form-urlencoded",
              },
              body: new URLSearchParams({
                client_id: registration.clientId,
                client_secret: input.clientConfig.clientSecret,
                redirect_uri: input.redirectUri,
                code: input.code,
                code_verifier: input.codeVerifier,
              }),
              signal: input.signal ? AbortSignal.any([input.signal, exchangeTimeout]) : exchangeTimeout,
              redirect: "error",
            },
          );
          if (!response.ok)
            throw input.createError("GitHub refused authorization.");
          const payload: unknown = await response.json();
          const parsed = tokenResponse.safeParse(payload);
          if (!parsed.success) {
            const reason = z.object({
              error: z.enum(["incorrect_client_credentials", "redirect_uri_mismatch", "bad_verification_code", "unverified_user_email"]),
            }).safeParse(payload);
            if (reason.success)
              throw input.createError(`GitHub rejected the authorization code: ${reason.data.error}.`);
            throw input.createError("GitHub did not return an expiring App user token.");
          }
          const expiresAt = new Date(
            Date.now() + parsed.data.expires_in * 1000,
          ).toISOString();
          return {
            accessToken: parsed.data.access_token,
            tokenType: "bearer",
            expiresAt,
            providerSecret: {
              ...credentialBinding
                .omit({ expiresAt: true })
                .parse(registration),
              expiresAt,
            },
            metadata: {},
          };
        },
      },
      credentialValidators: {
        async oauth2(input, { fetcher, signal }) {
          const user = githubUser.safeParse(
            await githubApi("/user", input.accessToken, fetcher, signal),
          );
          if (!user.success)
            throw new ProviderRequestError(
              403,
              "GitHub user identity could not be verified.",
            );
          await verifyRepository((path) =>
            githubApi(path, input.accessToken, fetcher, signal),
          );
          return {
            profile: {
              accountId: String(user.data.id),
              displayName: user.data.login,
            },
          };
        },
      },
    }),
  };
}
