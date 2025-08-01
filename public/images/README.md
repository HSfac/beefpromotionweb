# 🖼️ 이미지 파일 위치 가이드

## 📁 폴더 구조
```
public/images/
├── hero/           # 메인페이지 히어로 섹션 배경이미지
├── menu/           # 메뉴 관련 이미지들
├── about/          # 회사/브랜드 소개 이미지들
└── README.md       # 이 파일
```

## 🎯 헤로섹션 배경이미지 넣는 방법

### 1. 이미지 파일 추가
다음 경로에 이미지 파일을 넣으세요:
- `public/images/hero/hero-bg.jpg` (또는 .png, .webp)
- `public/images/hero/hero-bg-mobile.jpg` (모바일용 - 선택사항)

### 2. 권장 이미지 사양
- **해상도**: 1920x1080 이상 (Full HD)
- **비율**: 16:9 또는 21:9 (와이드)
- **용량**: 500KB 이하 (최적화 필요)
- **형식**: WebP > JPG > PNG 순으로 권장

### 3. 이미지 예시 파일명
- `hero-bg.webp` - 메인 배경
- `hero-overlay.png` - 오버레이 이미지 (선택사항)
- `samgyeop-hero.jpg` - 삼겹살 관련 이미지

## 🚀 사용 예시
```javascript
// 컴포넌트에서 사용
backgroundImage: "url('/images/hero/hero-bg.jpg')"
```

## 💡 팁
- 이미지 파일은 public 폴더에 넣으면 `/images/hero/파일명`으로 접근 가능
- Next.js Image 컴포넌트 사용 시 자동 최적화됨
- 다크/라이트 모드용 이미지를 따로 준비하면 더 좋음