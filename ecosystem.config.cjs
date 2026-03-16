// pm2 config for the standalone Caddy dev proxy.
//
// Usage:
//   pm2 start ~/promptql/caddy-dev/ecosystem.config.cjs
//   pm2 stop caddy-dev
//   pm2 logs caddy-dev

module.exports = {
  apps: [
    {
      name: 'caddy-dev',
      script: 'caddy',
      args: ['run', '--config', __dirname + '/Caddyfile'],
      autorestart: true,
      watch: [__dirname + '/Caddyfile'],
      max_restarts: 10,
    },
  ],
};
