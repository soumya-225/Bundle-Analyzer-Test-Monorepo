import { readFileSync, writeFileSync } from 'node:fs';

const configPath = 'bundle-analyzer.config.json';
const config = JSON.parse(readFileSync(configPath, 'utf8'));

function resolveWebhookUrls(urls) {
  if (process.env.TEAMS_WEBHOOK_URL) {
    return [process.env.TEAMS_WEBHOOK_URL];
  }

  if (!urls?.length) {
    return undefined;
  }

  return urls
    .map((url) => (url === '${TEAMS_WEBHOOK_URL}' ? process.env.TEAMS_WEBHOOK_URL : url))
    .filter(Boolean);
}

config.pipeline = {
  ...config.pipeline,
  activeBranch: config.pipeline?.activeBranch ?? 'main',
  pipelineId: process.env.CI_PIPELINE_ID ?? config.pipeline?.pipelineId ?? '',
  notify: true,
  pushHistory: true,
};

config.notifications = {
  ...config.notifications,
  enabled: true,
  teamsWebhookUrls: resolveWebhookUrls(config.notifications?.teamsWebhookUrls),
  recipients: config.notifications?.recipients ?? ['mobile-platform'],
  statusColors: config.notifications?.statusColors ?? {
    OK: 'Good',
    WARN: 'Warning',
    FAIL: 'Attention',
  },
};

if (config.branches?.[0]) {
  config.branches[0].notifications = {
    ...config.branches[0].notifications,
    teamsWebhookUrls: resolveWebhookUrls(config.branches[0].notifications?.teamsWebhookUrls),
    recipients: config.branches[0].notifications?.recipients ?? ['mobile-team'],
  };
}

config.history = {
  ...config.history,
  pushEnabled: true,
};

if (process.env.CI_PAGES_URL) {
  config.reporting = {
    ...config.reporting,
    pagesBaseUrl: process.env.CI_PAGES_URL,
  };
}

writeFileSync(configPath, `${JSON.stringify(config, null, 2)}\n`);
