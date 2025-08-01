# 🥩 삼겹왕 - 삼겹살 프랜차이즈 웹사이트

삼겹왕은 대한민국 최고의 삼겹살 프랜차이즈 브랜드의 공식 웹사이트입니다. Next.js 14와 Supabase를 활용하여 구축되었습니다.

## ✨ 주요 기능

### 🏠 홈페이지
- 브랜드 소개 및 히어로 섹션
- 삼겹왕만의 특별함 소개
- 인기 메뉴 미리보기
- 가맹 문의 CTA

### 🍽️ 메뉴 페이지
- 카테고리별 메뉴 필터링 (세트, 고기, 사이드, 음료)
- 인기 메뉴 하이라이트
- 가격 정보 및 상세 설명
- 반응형 메뉴 카드 디자인

### 🏪 매장 찾기
- 지역별 매장 검색
- 매장명/주소 기반 검색
- 매장 상세 정보 (주소, 전화번호, 영업시간)
- 전화걸기 및 길찾기 기능
- 영업 상태 표시

### 💼 가맹 문의
- 가맹 절차 안내 (4단계)
- 투자 정보 및 비용 안내
- 브랜드 장점 소개
- 가맹 상담 신청 폼
- 전화 상담 안내

### 🎉 이벤트 & 공지사항
- 진행중/종료된 이벤트 필터링
- 이벤트 상세 내용
- 소셜미디어 연동
- 이벤트 소식 구독 안내

## 🛠 기술 스택

- **Frontend**: Next.js 14 (App Router)
- **언어**: TypeScript
- **스타일링**: Tailwind CSS
- **UI 컴포넌트**: Custom components with shadcn/ui 스타일
- **Backend**: Supabase (준비됨)
- **폰트**: Geist Sans, Geist Mono

## 📁 프로젝트 구조

```
src/
├── app/                    # Next.js 14 App Router
│   ├── layout.tsx         # 루트 레이아웃
│   ├── page.tsx           # 홈페이지
│   ├── menu/             # 메뉴 페이지
│   ├── stores/           # 매장 찾기
│   ├── franchise/        # 가맹 문의
│   └── events/           # 이벤트
├── components/
│   ├── navigation.tsx    # 네비게이션 바
│   ├── footer.tsx        # 푸터
│   └── ui/              # UI 컴포넌트
├── lib/
│   ├── supabase.ts      # Supabase 클라이언트
│   └── utils.ts         # 유틸리티 함수
└── types/
    └── index.ts         # TypeScript 타입 정의
```

## 🚀 시작하기

### 1. 의존성 설치
```bash
npm install
```

### 2. 환경 변수 설정
`.env.local.example` 파일을 복사하여 `.env.local`로 이름을 변경하고 Supabase 정보를 입력하세요:

```bash
cp .env.local.example .env.local
```

`.env.local` 파일에서 다음 값들을 설정하세요:
```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
```

### 3. Supabase 데이터베이스 설정
`supabase-schema.sql` 파일의 내용을 Supabase SQL 편집기에서 실행하여 테이블과 샘플 데이터를 생성하세요.

### 4. 개발 서버 실행
```bash
npm run dev
```

웹사이트가 [http://localhost:3000](http://localhost:3000)에서 실행됩니다.

## 📊 데이터베이스 스키마

### 테이블 구조
- **menu_items**: 메뉴 정보
- **stores**: 매장 정보
- **franchise_inquiries**: 가맹 문의
- **events**: 이벤트 및 공지사항

자세한 스키마는 `supabase-schema.sql` 파일을 참조하세요.

## 🎨 디자인 특징

- **브랜드 컬러**: 오렌지-레드 그라디언트 (#ea580c - #dc2626)
- **반응형 디자인**: 모바일, 태블릿, 데스크톱 지원
- **사용자 경험**: 직관적인 네비게이션과 명확한 CTA
- **접근성**: 시맨틱 HTML과 적절한 색상 대비

## 🔧 추가 개발 사항

현재 구현된 기능들은 모크 데이터를 사용하고 있습니다. 실제 운영을 위해서는 다음 사항들을 추가 개발해야 합니다:

1. **Supabase 연동 완료**
   - API 함수 구현
   - 실시간 데이터 연동
   - 인증 시스템 (관리자용)

2. **관리자 패널**
   - 메뉴 관리
   - 매장 관리
   - 가맹 문의 관리
   - 이벤트 관리

3. **추가 기능**
   - 이미지 업로드 (Supabase Storage)
   - 이메일 알림 시스템
   - SEO 최적화
   - 성능 최적화

## 📝 라이센스

이 프로젝트는 삼겹왕 브랜드를 위한 데모 웹사이트입니다.

## 🤝 기여

프로젝트 개선을 위한 제안이나 버그 리포트는 언제든 환영합니다!

---

**삼겹왕** - 대한민국 최고의 삼겹살 프랜차이즈 ✨