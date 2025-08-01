-- 삼겹살 프랜차이즈 웹사이트 데이터베이스 스키마

-- 메뉴 아이템 테이블
CREATE TABLE menu_items (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  description TEXT,
  price INTEGER NOT NULL,
  image_url TEXT,
  category VARCHAR(20) NOT NULL CHECK (category IN ('meat', 'side', 'drink', 'set')),
  is_popular BOOLEAN DEFAULT FALSE,
  is_available BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 매장 정보 테이블
CREATE TABLE stores (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  address TEXT NOT NULL,
  phone VARCHAR(20) NOT NULL,
  latitude DECIMAL(10, 8),
  longitude DECIMAL(11, 8),
  opening_hours TEXT NOT NULL,
  is_open BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 가맹 문의 테이블
CREATE TABLE franchise_inquiries (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name VARCHAR(50) NOT NULL,
  phone VARCHAR(20) NOT NULL,
  email VARCHAR(100) NOT NULL,
  preferred_location TEXT,
  capital INTEGER,
  experience TEXT,
  message TEXT,
  status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'contacted', 'completed')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 이벤트 테이블
CREATE TABLE events (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  content TEXT NOT NULL,
  image_url TEXT,
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 샘플 데이터 삽입
INSERT INTO menu_items (name, description, price, category, is_popular) VALUES
('삼겹왕 세트', '프리미엄 삼겹살 + 된장찌개 + 밑반찬', 24000, 'set', true),
('프리미엄 삼겹살', '1등급 국내산 삼겹살 200g', 18000, 'meat', true),
('목살구이', '부드러운 목살 200g', 16000, 'meat', false),
('매운 갈비찜', '특제 양념으로 만든 매콤달콤한 갈비찜', 28000, 'meat', true),
('된장찌개', '구수한 된장찌개', 8000, 'side', false),
('김치찌개', '얼큰한 김치찌개', 8000, 'side', false),
('해물파전', '신선한 해물이 가득한 바삭한 파전', 15000, 'side', true),
('소주', '참이슬 360ml', 4000, 'drink', false),
('맥주', '카스 500ml', 5000, 'drink', false),
('콜라', '코카콜라 500ml', 3000, 'drink', false);

INSERT INTO stores (name, address, phone, latitude, longitude, opening_hours) VALUES
('삼겹왕 강남점', '서울특별시 강남구 테헤란로 123', '02-1234-5678', 37.5172, 127.0473, '매일 11:00-23:00'),
('삼겹왕 홍대점', '서울특별시 마포구 홍익로 456', '02-2345-6789', 37.5519, 126.9222, '매일 11:00-24:00'),
('삼겹왕 부산점', '부산광역시 해운대구 해운대로 789', '051-3456-7890', 35.1586, 129.1604, '매일 11:00-23:00');

INSERT INTO events (title, content, start_date, end_date) VALUES
('오픈 기념 할인', '신규 매장 오픈을 기념하여 모든 메뉴 20% 할인!', '2024-01-01', '2024-01-31'),
('가맹점주 모집', '삼겹왕과 함께 성공하세요! 가맹비 할인 혜택', '2024-02-01', '2024-02-29');