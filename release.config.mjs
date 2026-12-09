process.env.SEMANTIC_RELEASE_PACKAGE = "Ts.ED Formio.js";

export default {
  branches: [
    "master",
    { name: "alpha", prerelease: true, channel: "alpha" },
    { name: "beta", prerelease: true, channel: "beta" },
    { name: "rc", prerelease: true, channel: "rc" }
  ],
  verifyConditions: [
    "@semantic-release/github",
    // Packages are published by @tsed/monorepo-utils with npm trusted publishing (OIDC): no NPM_TOKEN to verify.
    ["@semantic-release/npm", { npmPublish: false }],
    "@tsed/monorepo-utils/semantic-release",
    "semantic-release-slack-bot"
  ],
  analyzeCommits: ["@semantic-release/commit-analyzer"],
  verifyRelease: [],
  generateNotes: ["@semantic-release/release-notes-generator"],
  prepare: [["@semantic-release/npm", { npmPublish: false }], "@tsed/monorepo-utils/semantic-release"],
  publish: ["@tsed/monorepo-utils/semantic-release", "@semantic-release/github"],
  success: [
    "@semantic-release/github",
    "@tsed/monorepo-utils/semantic-release",
    [
      "semantic-release-slack-bot",
      {
        markdownReleaseNotes: true,
        notifyOnSuccess: true
      }
    ]
  ],
  fail: ["@semantic-release/github"],
  npmPublish: false
};
