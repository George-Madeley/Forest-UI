/**
 * A semantic-release plugin that creates a GitHub release for each new version, with the release notes as its body.
 *
 * It reads the token from GITHUB_TOKEN, which needs the contents: write permission. Without it, the plugin warns and skips
 * the release, so the other steps still run.
 *
 * Node loads this file directly by stripping its types, so it may only use Node built-ins and erasable syntax.
 */
import type { PublishContext, VerifyConditionsContext } from "semantic-release";

/** The plugin's options in release.config.ts. */
export interface GitHubPluginConfig {
  /** The GitHub API's base URL. Defaults to https://api.github.com. */
  apiUrl?: string;
}

/** The fields this plugin reads from a GitHub release. */
interface GitHubRelease {
  /** The release's page on GitHub. */
  html_url: string;
}

/** The release's name in semantic-release's output. */
const RELEASE_NAME = "GitHub release";

/**
 * Gets the owner and name of the repository from its git URL.
 * @param repositoryUrl - An SSH or HTTPS git URL, such as https://github.com/George-Madeley/Forest-UI.git.
 * @returns The owner and repository name.
 */
export function parseRepository(repositoryUrl: string): {
  owner: string;
  repo: string;
} {
  const match = /[/:]([^/:]+)\/([^/]+?)(?:\.git)?\/?$/.exec(repositoryUrl);

  if (!match)
    throw new Error(`Can't find the owner and repository in ${repositoryUrl}`);

  return { owner: match[1], repo: match[2] };
}

/**
 * Calls the GitHub REST API.
 * @param config - The plugin's options.
 * @param token - A GitHub token.
 * @param path - The API path, such as /repos/{owner}/{repo}.
 * @param init - Options for fetch.
 * @returns The response.
 */
function githubFetch(
  config: GitHubPluginConfig,
  token: string,
  path: string,
  init: RequestInit = {}
) {
  const baseUrl = (config.apiUrl ?? "https://api.github.com").replace(
    /\/$/,
    ""
  );

  return fetch(`${baseUrl}${path}`, {
    ...init,
    headers: {
      Accept: "application/vnd.github+json",
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      "X-GitHub-Api-Version": "2022-11-28",
      ...init.headers,
    },
  });
}

/**
 * Checks that the token can create releases in the repository. Runs before semantic-release tags anything.
 * @param config - The plugin's options.
 * @param context - semantic-release's context.
 */
export async function verifyConditions(
  config: GitHubPluginConfig,
  context: VerifyConditionsContext
) {
  const token = context.env.GITHUB_TOKEN;

  if (!token) {
    context.logger.warn(
      "GITHUB_TOKEN isn't set; no GitHub release will be created"
    );
    return;
  }

  const { owner, repo } = parseRepository(context.options.repositoryUrl ?? "");
  const response = await githubFetch(config, token, `/repos/${owner}/${repo}`);

  if (!response.ok) {
    throw new Error(
      `Can't read ${owner}/${repo} on GitHub: ${response.status} ${await response.text()}`
    );
  }

  const { permissions } = (await response.json()) as {
    permissions?: { push?: boolean };
  };

  if (permissions && !permissions.push)
    throw new Error(`GITHUB_TOKEN can't create releases in ${owner}/${repo}`);
}

/**
 * Creates the GitHub release for the new tag, or returns the existing one when it was already created.
 * @param config - The plugin's options.
 * @param context - semantic-release's context.
 * @returns The release's name and URL, or false when skipped.
 */
export async function publish(
  config: GitHubPluginConfig,
  context: PublishContext
) {
  const token = context.env.GITHUB_TOKEN;

  if (!token) return false;

  const { owner, repo } = parseRepository(context.options.repositoryUrl ?? "");
  const { gitTag, name, notes } = context.nextRelease;
  const releases = `/repos/${owner}/${repo}/releases`;

  const existing = await githubFetch(
    config,
    token,
    `${releases}/tags/${encodeURIComponent(gitTag)}`
  );

  if (existing.ok) {
    const release = (await existing.json()) as GitHubRelease;
    context.logger.log(
      `The GitHub release for ${gitTag} already exists: ${release.html_url}`
    );
    return { name: RELEASE_NAME, url: release.html_url };
  }

  const response = await githubFetch(config, token, releases, {
    method: "POST",
    body: JSON.stringify({
      tag_name: gitTag,
      name,
      body: notes ?? "",
      prerelease: Boolean(context.branch.prerelease),
    }),
  });

  if (!response.ok) {
    throw new Error(
      `Can't create the GitHub release for ${gitTag}: ${response.status} ${await response.text()}`
    );
  }

  const release = (await response.json()) as GitHubRelease;
  context.logger.success(`Created the GitHub release ${release.html_url}`);

  return { name: RELEASE_NAME, url: release.html_url };
}
