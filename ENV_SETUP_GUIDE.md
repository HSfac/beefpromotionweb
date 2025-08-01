# 🔐 삼겹왕 프랜차이즈 환경변수 설정 가이드

## 📋 필수 설정 항목

### 1. 🗄️ Supabase 설정 (필수)
```bash
# Supabase 프로젝트 생성 후 설정
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
```

**설정 방법:**
1. [Supabase](https://supabase.com) 회원가입
2. 새 프로젝트 생성
3. Settings > API에서 URL과 Keys 복사
4. 데이터베이스 스키마 실행 (`supabase-schema.sql`)

### 2. 📱 연락처 설정 (권장)
```bash
NEXT_PUBLIC_PHONE_NUMBER=1588-1234
NEXT_PUBLIC_KAKAO_CHANNEL_URL=https://pf.kakao.com/_삼겹왕
```

## 📋 선택 설정 항목

### 3. 📧 이메일 알림 (선택)
```bash
# Gmail SMTP 설정 예시
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_app_password
ADMIN_EMAIL=admin@samgyeopwang.com
```

### 4. 🗺️ 지도 서비스 (선택)
```bash
# Google Maps 또는 Naver Maps
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_api_key
NEXT_PUBLIC_NAVER_MAPS_CLIENT_ID=your_client_id
```

### 5. 📊 분석 도구 (선택)
```bash
# Google Analytics
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX

# Facebook Pixel
NEXT_PUBLIC_FACEBOOK_PIXEL_ID=your_pixel_id
```

## 🚀 설정 단계별 가이드

### Step 1: 환경변수 파일 생성
```bash
# .env.local.example을 복사하여 .env.local 생성
cp .env.local.example .env.local
```

### Step 2: 필수 값 입력
1. **Supabase 설정** (필수)
   - Supabase 프로젝트 생성
   - URL과 API 키 복사
   - `.env.local`에 입력

2. **연락처 정보** (권장)
   - 실제 전화번호로 변경
   - 카카오톡 채널 URL 설정

### Step 3: 선택 기능 설정
- 이메일 알림 원하면 SMTP 설정
- 지도 기능 원하면 Maps API 설정
- 분석 원하면 GA/Pixel 설정

## 🔧 개발 vs 운영 환경

### 개발 환경 (.env.local)
```bash
NODE_ENV=development
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 운영 환경 (배포 시)
```bash
NODE_ENV=production
NEXT_PUBLIC_APP_URL=https://your-domain.com
```

## ⚠️ 주의사항

1. **보안**
   - `.env.local` 파일은 절대 Git에 커밋하지 마세요
   - `NEXT_PUBLIC_` 접두사가 있는 변수만 클라이언트에서 접근 가능

2. **필수 확인**
   - Supabase 설정 없이는 데이터 저장/불러오기 불가
   - 전화번호는 실제 서비스 번호로 변경 필요

3. **테스트**
   - 설정 후 `npm run dev`로 정상 작동 확인
   - 가맹 문의 폼 테스트해보기

## 🎯 우선순위

### 🔴 필수 (바로 설정)
- Supabase 데이터베이스
- 연락처 정보

### 🟡 권장 (나중에 설정)
- 이메일 알림
- 지도 서비스

### 🟢 선택 (필요시 설정)
- 분석 도구
- 소셜 미디어 연동