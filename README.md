# Codeit Vendit Design System (벤디트 캘린더 프로토타입)

Figma Make에서 내려받은 코드를 Vercel 배포 가능하도록 정리한 프로젝트입니다.

## 로컬 실행

```bash
pnpm install
pnpm dev        # http://localhost:8443
pnpm build      # 프로덕션 빌드 (dist/)
```

## Vercel 배포 순서

1. GitHub에 새 레포 생성 후 이 폴더를 push
   ```bash
   git init
   git add .
   git commit -m "init: vendit calendar prototype"
   git remote add origin <내 레포 주소>
   git push -u origin main
   ```
2. vercel.com → Add New → Project → 방금 만든 레포 import
3. Framework Preset이 **Vite**로 자동 인식되는지 확인 (Build: `pnpm build`, Output: `dist`)
4. Deploy 클릭 → 끝

## 참고

- `.figma/make/site.json`은 Make zip에 빠져 있어 복원한 파일입니다 (사이트 제목/메타 설정용). 지우면 빌드가 깨집니다.
- `src/figma-app.jsx`는 Make가 번들링한 코드라 변수명이 난독화되어 있습니다. 화면 수정이 필요하면 이 파일을 직접 고치기보다 Make에서 수정 후 다시 내려받는 쪽이 편합니다.
- `robots: index false` 설정이라 검색엔진에 노출되지 않습니다 (포트폴리오 프로토타입용으로 적절).
