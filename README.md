# portfolio

김승환의 포트폴리오입니다.

- Vite · React · TypeScript · Tailwind CSS
- 내용은 `src/content/` 에, 화면은 `src/App.tsx` 에 있습니다.

```sh
pnpm install
pnpm dev     # http://localhost:5173/portfolio/
pnpm build   # dist/
```

## 배포

`./deploy.sh` 가 빌드한 뒤 `dist/` 를 서버의 정적 폴더로 올립니다.
접속 정보는 git 에서 빠진 `deploy.local.env` 에 둡니다(`PI_HOST`, `PI_KEY`).
