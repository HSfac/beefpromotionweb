# 🚀 Vercel 배포 환경변수 설정 가이드

## ✅ 빌드 테스트 완료!

✅ **빌드 성공** - 환경변수 없이도 배포 가능  
✅ **에러 수정 완료** - window 객체 SSR 에러 해결  
✅ **더미 환경변수** - Supabase 없어도 작동  

## 1️⃣ 즉시 배포하기 (0분)

**지금 바로 배포 가능합니다!** 

```bash
git add .
git commit -m "Vercel 배포 준비 완료"
git push origin main
```

### Vercel에서 최소한 설정할 환경변수:

```bash
# 권장 - 앱 URL 설정 (안 해도 배포됨)
NEXT_PUBLIC_APP_URL=https://your-app-name.vercel.app

# 선택 - 연락처 정보 (기본값 사용중)
NEXT_PUBLIC_PHONE_NUMBER=1588-1234
```

## 2️⃣ Vercel 환경변수 설정 방법

1. **Vercel Dashboard 접속**
   - [vercel.com](https://vercel.com)에서 프로젝트 선택

2. **Settings > Environment Variables**
   - Key: `NEXT_PUBLIC_APP_URL`
   - Value: `https://your-app-name.vercel.app`
   - Environment: `Production, Preview, Development` 모두 체크

3. **배포하기**
   ```bash
   # Git push하면 자동 배포됨
   git add .
   git commit -m "Vercel 배포 준비"
   git push origin main
   ```

## 3️⃣ 나중에 Supabase 연결하기

실제 데이터베이스 기능을 사용하려면:

1. **Supabase 프로젝트 생성**
   - [supabase.com](https://supabase.com)에서 프로젝트 생성

2. **Vercel에 Supabase 환경변수 추가**
   ```bash
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
   SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
   ```

3. **데이터베이스 스키마 실행**
   - `supabase-schema.sql` 파일을 Supabase SQL Editor에서 실행

## 🎯 우선순위별 설정

### 🟢 지금 바로 배포 (0분)
- 현재 상태로도 배포 가능
- 가맹점 문의 폼은 콘솔에만 출력됨

### 🟡 기본 기능 활성화 (10분)
- `NEXT_PUBLIC_APP_URL` 설정
- 연락처 정보 업데이트

### 🔴 완전한 기능 (30분)
- Supabase 설정으로 실제 데이터 저장
- 이메일 알림 설정

## 📋 현재 상태

✅ 빌드 에러 없이 배포 가능  
✅ 모든 페이지 정상 렌더링  
⚠️ 가맹점 문의 폼 - 콘솔 출력만  
❌ 실제 데이터 저장 불가 (Supabase 설정 필요)  

바로 `git push`하시면 Vercel에 배포됩니다! 🚀