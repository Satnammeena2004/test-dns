module.exports = {
  apps: [{
    name: 'nextjs-dev',
    script: 'npm',
    args: 'run dev',
    cwd: './',
    instances: 1,
    autorestart: true,
    watch: false,
    env: {
      NODE_ENV: 'development',
      PORT: 3000
    }
  }]
};
