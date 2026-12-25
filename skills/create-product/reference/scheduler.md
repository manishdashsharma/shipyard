# Scheduler container

Add this only when the product has jobs. `express-backend:scheduled-jobs` writes the scripts in `server/src/jobs` and the crontabs in `server/cron/`.

1. `server/Dockerfile`: install `supercronic` next to `tini` and copy `cron/` into the runtime stage.
2. Add the service to every `deploy/docker-compose.<env>.yml`. Copy `image` from the `server` service in that file. For staging, use `<slug>-scheduler-staging`, `cron/staging.crontab` and `.env.staging`.

```yaml
  scheduler:
    image: <same image line as server, SERVER_TAG included>
    container_name: <slug>-scheduler
    restart: unless-stopped
    command: ['supercronic', '-passthrough-logs', 'cron/prod.crontab']
    env_file:
      - .env.prod
    environment:
      RUN_MIGRATIONS: 'false'
    depends_on:
      server:
        condition: service_healthy
    healthcheck:
      disable: true
    networks:
      - internal
    logging:
      driver: json-file
      options: { max-size: '10m', max-file: '5' }
```

The name must be `scheduler`: the deploy workflow updates it together with `server` when it exists. Jobs that call outside services work, because `internal` still has internet access.

Keep staging jobs to cleanups. Nothing on staging should email or message real people.
