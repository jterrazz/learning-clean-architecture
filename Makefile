.PHONY: check
check:
	docker compose -f scripts/docker/docker-compose.yml build open-mt-api
	bash scripts/docker.sh lint
	bash scripts/docker.sh test:unit
	bash scripts/docker.sh test:integration
