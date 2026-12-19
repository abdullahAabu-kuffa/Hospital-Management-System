# Docker Guide

This guide explains the basic Docker workflow for any project using Docker Compose.

## 1. Requirements

Install **Docker Desktop** and start it.

Check that Docker is running:

```powershell
docker version
```

The output should include both `Client` and `Server`.

## 2. Open the project

Open a terminal in the directory that contains:

- `docker-compose.yml` or `compose.yml`
- `Dockerfile` or a Dockerfile inside a service directory

```powershell
cd <project-directory>
```

## 3. Create an environment file

If the project has `.env.example`, copy it:

```powershell
Copy-Item .env.example .env
```

Edit `.env` and set the required passwords, ports, database names, and other values.

Do not commit `.env` because it may contain secrets.

## 4. Start the project

Build images and start all services:

```powershell
docker compose up --build -d
```

- `--build` rebuilds images.
- `-d` runs containers in the background.

To run in the foreground and view logs:

```powershell
docker compose up --build
```

Press `Ctrl+C` to stop the foreground process.

## 5. Check the project

Show running containers:

```powershell
docker compose ps
```

Show logs:

```powershell
docker compose logs
```

Show logs for one service:

```powershell
docker compose logs <service-name>
```

Follow logs in real time:

```powershell
docker compose logs -f <service-name>
```

## 6. Use the application

Open the URL or port defined by the project.

Example:

```text
http://localhost:3000
```

For a database, use the host port and credentials from `.env`.

## 7. Stop the project

Stop and remove containers and the Compose network:

```powershell
docker compose down
```

This usually keeps named volumes and database data.

Stop containers without removing them:

```powershell
docker compose stop
```

Start stopped containers:

```powershell
docker compose start
```

## 8. Restart after changes

Rebuild and restart:

```powershell
docker compose up --build -d
```

If only `.env` changed:

```powershell
docker compose up -d --force-recreate
```

## 9. Reset the project

Remove containers, the network, and volumes:

```powershell
docker compose down -v
```

Then start again:

```powershell
docker compose up --build -d
```

Warning: `-v` deletes database data stored in named volumes.

## 10. Useful commands

| Task | Command |
| --- | --- |
| Validate configuration | `docker compose config` |
| Build images | `docker compose build` |
| Start in background | `docker compose up -d` |
| Show containers | `docker compose ps` |
| Show logs | `docker compose logs` |
| Follow logs | `docker compose logs -f` |
| Stop containers | `docker compose stop` |
| Start containers | `docker compose start` |
| Remove containers and network | `docker compose down` |
| Remove containers and volumes | `docker compose down -v` |
| Run a command in a service | `docker compose exec <service> <command>` |
| Open a shell in a service | `docker compose exec <service> sh` |

## Troubleshooting

### Docker Desktop is not running

Start Docker Desktop, then run:

```powershell
docker version
```

### Port is already in use

Change the host port in `.env` or `docker-compose.yml`, then recreate:

```powershell
docker compose up -d --force-recreate
```

### A service is unhealthy or exits

Check its logs:

```powershell
docker compose logs <service-name>
```

Check container status:

```powershell
docker compose ps -a
```

### Environment changes are not applied

Recreate containers:

```powershell
docker compose up -d --force-recreate
```

### Database has old data or passwords

Reset the volumes:

```powershell
docker compose down -v
docker compose up --build -d
```

Only use this when deleting the database data is acceptable.

### Configuration is not correct

View the resolved configuration:

```powershell
docker compose config
```

## Recommended workflow

```powershell
docker compose config
docker compose up --build -d
docker compose ps
docker compose logs
```

When finished:

```powershell
docker compose down
```
