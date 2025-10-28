# 🚀 빠른 시작 가이드

Vercel 배포를 위한 5분 요약 가이드입니다.

## ✅ 준비된 것들

프로젝트가 Vercel 배포 준비가 완료되었습니다:
- ✅ PostgreSQL 데이터베이스 설정
- ✅ 빌드 오류 수정 (폰트 문제 해결)
- ✅ 환경 변수 설정 가이드

## 📝 Vercel 배포 3단계

### 1단계: GitHub에 올리기 (5분)

터미널에서:

```bash
# Git 초기화 (아직 안 했다면)
git init

# 모든 파일 추가
git add .

# 커밋
git commit -m "Ready for Vercel deployment"

# GitHub에 저장소 만들고 푸시
# (GitHub 웹사이트에서 새 저장소 만든 후)
git remote add origin https://github.com/당신의사용자명/memo-app.git
git push -u origin main
```

### 2단계: Vercel에 배포 (3분)

1. https://vercel.com 접속 → GitHub로 로그인
2. **"Add New..."** → **"Project"** 클릭
3. GitHub 저장소에서 `memo-app` 선택
4. **"Import"** 클릭

### 3단계: 환경 변수 설정 (5분)

**중요!** 이 단계를 꼭 해야 합니다!

#### 3-1. 데이터베이스 생성
1. Vercel Dashboard → **"Storage"** 탭
2. **"Create Database"** → **"Postgres"** 선택
3. 이름: `memo-db` → **"Create"**
4. DATABASE_URL 복사해두기

#### 3-2. 환경 변수 추가

**"Environment Variables"** 섹션에서:

| Name | Value | 설명 |
|------|-------|------|
| DATABASE_URL | `postgresql://...` | 위에서 복사한 값 |
| NEXTAUTH_SECRET | `아무랜덤문자열` | https://generate-secret.vercel.app/32 |
| NEXTAUTH_URL | `https://your-app.vercel.app` | 나중에 실제 URL로 변경 |

✅ 각 환경 변수의 체크박스는 **모두** 체크!

#### 3-3. 배포!

**"Deploy"** 버튼 클릭 → 완료! 🎉

### 4단계: 데이터베이스 설정 (1분)

배포 후:

1. Vercel Dashboard → 프로젝트 → **"Deployments"**
2. 가장 최근 배포 클릭 → **"..."** → **"Open in Terminal"**
3. 터미널에서 실행:
   ```bash
   npx prisma migrate deploy
   ```

## 🎉 끝!

배포된 URL로 접속해서 테스트해보세요!

---

## ❓ 자주 묻는 질문

### Q: 비용이 얼마나 드나요?
A: Vercel과 Vercel Postgres 모두 무료 플랜이 있습니다!

### Q: 로컬에서 계속 개발할 수 있나요?
A: 네! `npm run dev`로 계속 개발 가능합니다.

### Q: 코드를 수정하면?
A: GitHub에 푸시하면 자동으로 Vercel에 배포됩니다!

### Q: 데이터베이스는 어디에 있나요?
A: Vercel Storage에서 관리합니다. 로컬 파일이 아닙니다.

---

## 📚 더 자세한 정보

- 전체 가이드: [DEPLOYMENT.md](./DEPLOYMENT.md)
- 문제 해결: Vercel Dashboard → Deployments → 로그 확인

