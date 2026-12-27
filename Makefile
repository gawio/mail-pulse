# Mail Pulse - run `make` to list the commands.
.DEFAULT_GOAL := help
.PHONY: help install test chrome firefox sign all

# Reads one value from .env without printing it.
env_value = $$(sed -n 's/^$(1)=//p' .env | tail -n 1 | tr -d "\r\"'")

help: ## Show this list
	@awk -F ':.*## ' '/^[a-z]+:.*## / {printf "  make %-9s %s\n", $$1, $$2}' $(MAKEFILE_LIST)

install: ## Install dependencies (first time only)
	npm install

test: ## Run the tests
	npm test

chrome: ## Build for Chrome/Edge: dist/ and mail-pulse-edge.zip
	npm run package:edge

firefox: ## Build for Firefox: dist-firefox/ and mail-pulse-firefox.zip (unsigned)
	npm run package:firefox

# Checks the keys before building. web-ext reads WEB_EXT_* from the environment,
# so the keys never appear in the terminal or the process list.
sign: ## Build and sign for Firefox: .xpi in web-ext-artifacts/
	@test -f .env || { echo "Missing .env (see SETUP.md)"; exit 1; }
	@WEB_EXT_API_KEY="$(call env_value,WEB_EXT_API_KEY)"; \
	WEB_EXT_API_SECRET="$(call env_value,WEB_EXT_API_SECRET)"; \
	if [ -z "$$WEB_EXT_API_KEY" ] || [ -z "$$WEB_EXT_API_SECRET" ]; then \
		echo "Add WEB_EXT_API_KEY and WEB_EXT_API_SECRET to .env first."; \
		echo "Get them at https://addons.mozilla.org/developers/addon/api/key/"; \
		exit 1; \
	fi; \
	export WEB_EXT_API_KEY WEB_EXT_API_SECRET; \
	npm run build:firefox && \
	npx web-ext sign --source-dir dist-firefox --channel unlisted && \
	echo "Done. Install the new .xpi from web-ext-artifacts/"

all: test chrome sign ## Test, then build Chrome/Edge and signed Firefox
