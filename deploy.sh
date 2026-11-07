#!/usr/bin/env bash
# 빌드한 정적 파일을 플래너가 사는 Pi 에 올린다.
# 서빙은 Pi 의 tailscale 이 맡는다 (플래너는 건드리지 않는다):
#   sudo tailscale funnel --bg --set-path /portfolio /var/lib/portfolio/site
# 접속 정보(PI_HOST, PI_KEY)는 git 에서 빠진 deploy.local.env 에만 둔다.
set -euo pipefail
cd "$(dirname "$0")"

[ -f deploy.local.env ] || { echo "deploy.local.env 가 없습니다 (PI_HOST, PI_KEY)" >&2; exit 1; }
# shellcheck disable=SC1091
source deploy.local.env
KEY="${PI_KEY/#\~/$HOME}"
SITE=/var/lib/portfolio/site

pnpm build
ssh -i "$KEY" "$PI_HOST" "test -d $SITE || (sudo mkdir -p $SITE && sudo chown -R \$(id -un):\$(id -gn) /var/lib/portfolio)"
rsync -az --delete -e "ssh -i $KEY" dist/ "$PI_HOST:$SITE/"
echo "올림: $SITE"
