#!/bin/sh
# Vercel build: publish the viewer in docs/ as dist/.
# Link previews (WhatsApp, Messenger, Slack...) need the preview image as a full URL,
# so og.png becomes https://<production domain>/og.png when Vercel provides the domain.
set -e
rm -rf dist
cp -R docs dist
if [ -n "$VERCEL_PROJECT_PRODUCTION_URL" ]; then
  sed -i "s#content=\"og.png\"#content=\"https://$VERCEL_PROJECT_PRODUCTION_URL/og.png\"#" dist/index.html
fi
echo "Built dist/ for ${VERCEL_PROJECT_PRODUCTION_URL:-a local test}"
