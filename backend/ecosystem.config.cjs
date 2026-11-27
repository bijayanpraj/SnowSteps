
module.exports = {
  apps: [
    {
      name: "snowsteps-api",
      script: "index.js",
      cwd: "/var/www/snowsteps/backend",
      node_args: "--env-file=/var/www/snowsteps/backend/.env",
      env: {
        NODE_ENV: "production",
        PORT: "8000"
      },
      instances: 1,
      exec_mode: "fork",
      autorestart: true,
      watch: false
    }
  ]
};
