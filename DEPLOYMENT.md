# Vercel 배포 가이드

이 가이드는 메모 앱을 Vercel에 배포하는 방법을 단계별로 안내합니다.

## 📋 준비 사항

1. GitHub 계정 (무료)
2. Vercel 계정 (무료)
3. Vercel Postgres 계정 (무료)

---

## 1단계: GitHub에 코드 업로드하기

### 1-1. Git 저장소 초기화 (아직 안 했다면)

```bash
# 터미널에서 실행
git init
git add .
git commit -m "Initial commit"
```

### 1-2. GitHub 저장소 생성

1. https://github.com/new 접속
2. Repository name: `memo-app` (원하는 이름)
3. Public 또는 Private 선택
4. **"Create repository"** 클릭

### 1-3. 코드 업로드

터미널에서 실행:

```bash
git remote add origin https://github.com/당신의사용자명/memo-app.git
git branch -M main
git push -u origin main
```

> 💡 **새로고침 방법**: 코드가 GitHub에 업로드되지 않았다면, 
> GitHub 웹사이트를 새로고침 해보세요.

---

## 2단계: Vercel Postgres 데이터베이스 생성

### 2-1. Vercel 계정 생성

1. https://vercel.com 접속
2. "Sign Up" → GitHub로 로그인

### 2-2. Postgres 데이터베이스 생성

1. Vercel Dashboard → **"Storage"** 탭
2. **"Create Database"** 클릭
3. **"Postgres"** 선택
4. 
   - Store name: `memo-db`
   - Region: `Seoul (South Korea)` (가장 가까운 지역 선택)
5. **"Create"** 클릭

### 2-3. 데이터베이스 연결 정보 복사

생성 후 다음 정보를 복사해두세요:

```
DATABASE_URL="postgresql://..."
```

이것은 나중에 필요합니다!

---

## 3단계: Vercel에 프로젝트 배포

### 3-1. 새 프로젝트 만들기

1. Vercel Dashboard → **"Add New..."** → **"Project"**
2. GitHub 저장소에서 `memo-app` 선택
3. **"Import"** 클릭

### 3-2. 환경 변수 설정

**"Environment Variables"** 섹션에서 다음을 추가하세요:

#### 추가해야 할 환경 변수:

1. **DATABASE_URL**
   - Value: 2단계에서 복사한 PostgreSQL 연결 URL
   - ✅ "Production", "Preview", "Development" 모두 선택

2. **NEXTAUTH_SECRET**
   - Value: 아무 긴 랜덤 문자열 (예: `your-very-long-random-secret-key-for-production-2024`)
   - ✅ "Production", "Preview", "Development" 모두 선택
   - 💡 안전한 랜덤 문자열 생성: https://generate-secret.vercel.app/32

3. **NEXTAUTH_URL**
   - Production: `https://your-app-name.vercel.app`
   - Preview: `https://your-app-name-git-branch-username.vercel.app`  
   - Development: `http://localhost:3000`
   - ✅ 각각 해당 환경에만 선택
   - 🔄 나중에 실제 도메인이 생기면 업데이트 필요

### 3-3. 빌드 설정 확인

**"Build and Output Settings"**에서:
- Framework Preset: **Next.js** (자동 감지됨)
- Build Command: 자동 설정됨
- Output Directory: 자동 설정됨

그대로 두면 됩니다!

### 3-4. 배포 시작!

**"Deploy"** 버튼 클릭

⏳ 2-3분 정도 기다리면 배포 완료!

---

## 4단계: 데이터베이스 마이그레이션

### 4-1. Vercel Terminal 사용

배포 후:

1. Vercel Dashboard → 프로젝트 → **"Deployments"** 탭
2. 가장 최근 배포를 클릭
3. 우측 상단 **"..."** → **"Open in Terminal"**

### 4-2. 마이그레이션 실행

터미널에서 실행:

```bash
npx prisma migrate deploy
```

이 명령어로 데이터베이스 테이블이 생성됩니다.

---

## 5단계: 앱 테스트

배포된 URL로 접속:
`https://your-app-name.vercel.app`

### 확인 사항:
- ✅ 로그인 페이지가 보임
- ✅ 회원가입 가능
- ✅ 로그인 가능
- ✅ 메모 작성 가능
- ✅ 메모 저장 및 조회 가능

---

## 🔧 문제 해결

### 빌드 오류가 발생하면?

**오류 확인 방법:**
1. Vercel Dashboard → Deployments
2. 실패한 배포 클릭
3. 오류 로그 확인

**자주 발생하는 문제:**

1. **"Prisma Client not generated"**
   - 해결: `package.json`의 `postinstall` 스크립트 확인

2. **"DATABASE_URL not found"**
   - 해결: 환경 변수가 올바르게 설정되었는지 확인

3. **"Migration failed"**
   - 해결: Vercel Terminal에서 수동으로 마이그레이션 실행

### 데이터베이스 다시 생성하려면?

1. Vercel → Storage → 데이터베이스 삭제
2. 새로 만들기
3. 환경 변수 업데이트
4. 다시 배포

---

## 📌 중요 사항

### 로컬 개발하기

배포 후에도 로컬에서 계속 개발할 수 있습니다:

1. `.env` 파일 수정:
```
DATABASE_URL="postgresql://로컬접속URL"  # 또는 Vercel에서 복사한 URL
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="local-secret-key"
```

2. 마이그레이션 실행:
```bash
npx prisma migrate dev
```

### 코드 업데이트 후 자동 배포

GitHub에 푸시하면 자동으로 Vercel에 배포됩니다!

```bash
git add .
git commit -m "Update"
git push
```

몇 분 후 자동으로 새 버전이 배포됩니다. ✨

---

## 🎉 완료!

축하합니다! 이제 메모 앱이 인터넷 어디서나 접근 가능합니다!

**배포된 URL 공유하기:**
- 친구들에게 공유해보세요!
- 모바일에서도 접속 가능합니다

---

## 📞 도움이 필요하면

- Vercel 문서: https://vercel.com/docs
- Prisma 문서: https://www.prisma.io/docs
- Next.js 문서: https://nextjs.org/docs

