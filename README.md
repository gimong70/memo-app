# 메모 앱 (Memo App)

개인 메모 작성 및 관리 애플리케이션

## 주요 기능

- ✅ 사용자 인증 (회원가입, 로그인, 로그아웃)
- 📝 메모 작성, 수정, 삭제
- 🎨 메모 색상 커스터마이징
- 🔍 메모 검색 기능
- 💾 SQLite 데이터베이스

## 기술 스택

- **프레임워크**: Next.js 16
- **인증**: NextAuth.js
- **데이터베이스**: Prisma + PostgreSQL
- **UI**: Tailwind CSS + Radix UI
- **언어**: TypeScript

## 설치 및 실행

### 1. 의존성 설치

```bash
npm install --legacy-peer-deps
```

### 2. 환경 변수 설정

`.env` 파일을 생성하고 다음 내용을 추가하세요:

```env
DATABASE_URL="postgresql://사용자명:비밀번호@호스트:포트/데이터베이스명"
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret-key-change-this-in-production
```

> **🚀 Vercel 배포하기**: [DEPLOYMENT.md](./DEPLOYMENT.md) 파일을 참고하세요!

### 3. 로컬 개발용 (선택)

로컬에서 SQLite를 사용하려면:

1. `prisma/schema.prisma`에서:
   ```prisma
   datasource db {
     provider = "sqlite"
     url      = env("DATABASE_URL")
   }
   ```

2. `.env` 수정:
   ```
   DATABASE_URL="file:./dev.db"
   ```

3. 마이그레이션 실행:
   ```bash
   npx prisma generate
   npx prisma migrate dev
   ```

### 4. 개발 서버 실행

```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 앱을 확인하세요.

## 사용 방법

1. 처음 방문 시 `/login` 페이지로 리다이렉트됩니다
2. "계정이 없으신가요?" 버튼을 클릭하여 회원가입 페이지로 전환
3. 이메일, 비밀번호를 입력하여 회원가입
4. 회원가입 후 자동으로 로그인되어 메모 앱을 사용할 수 있습니다
5. 우측 상단의 프로필 아이콘을 클릭하여 로그아웃 가능

## 데이터베이스 스키마

### User
- id: 고유 식별자
- email: 이메일 주소 (고유)
- password: 암호화된 비밀번호
- name: 사용자 이름 (선택)
- createdAt: 생성 시간
- updatedAt: 수정 시간

### Memo
- id: 고유 식별자
- title: 제목
- content: 내용
- color: 색상 클래스
- userId: 사용자 ID (외래 키)
- createdAt: 생성 시간
- updatedAt: 수정 시간

## 개발 명령어

- `npm run dev`: 개발 서버 시작
- `npm run build`: 프로덕션 빌드
- `npm run start`: 프로덕션 서버 실행
- `npm run lint`: 코드 린트 검사

## 주의사항

### 프로덕션 배포 (Vercel)

Vercel에 배포할 때는 PostgreSQL을 사용합니다. 
자세한 내용은 [DEPLOYMENT.md](./DEPLOYMENT.md)를 참고하세요.

1. PostgreSQL 데이터베이스 생성 (Vercel Storage)
2. 환경 변수 설정 (DATABASE_URL, NEXTAUTH_SECRET 등)
3. 데이터베이스 마이그레이션 실행

