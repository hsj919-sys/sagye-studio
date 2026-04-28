# 사계절 스튜디오 웹사이트

> 경험이 증명하는 본식스냅 — 10,000쌍 이상의 부부가 선택한 프리미엄 웨딩스냅 스튜디오

---

## 📌 프로젝트 개요

| 항목 | 내용 |
|------|------|
| **프로젝트명** | 사계절 스튜디오 웹사이트 |
| **목적** | 웨딩 스냅 스튜디오 브랜드 사이트 + 상담 신청 + 관리자 대시보드 |
| **스택** | HTML5 · CSS3 · Vanilla JS · Tailwind CSS CDN |
| **백엔드** | Supabase (PostgreSQL) + 폴백: 플랫폼 Table API |
| **호스팅** | Netlify (권장) / AWS S3+CloudFront |
| **알림** | EmailJS (이메일) + Zapier Webhook (카카오) |

---

## 📂 파일 구조

```
/
├── index.html              # 사용자 메인 페이지
├── admin.html              # 관리자 대시보드
├── js/
│   └── config.js           # ⚙️ Supabase 키 & 설정 (배포 전 수정 필수)
├── supabase-setup.sql      # Supabase DB 초기화 SQL
├── netlify.toml            # Netlify 배포 설정
├── DEPLOY_GUIDE.md         # 상세 배포 가이드 (초보자용)
└── README.md               # 이 문서
```

---

## ✅ 구현된 기능

### 사용자 페이지 (index.html)
- [x] 반응형 메인 히어로 섹션
- [x] 베뉴별 갤러리 포트폴리오 (10개 베뉴, 필터/정렬)
- [x] 데스크톱 드롭다운 + 모바일 바텀시트 필터
- [x] 베뉴 상세 모달 + 라이트박스
- [x] 패키지 가격표 (Classic / Premium / Signature)
- [x] 서비스 탭 (웨딩스냅 / 가족촬영 / 리마인드웨딩)
- [x] 상담 신청 폼 (유효성 검사 포함)
- [x] **Supabase DB 저장** (+ 플랫폼 Table API 폴백)
- [x] EmailJS 이메일 알림 (선택)
- [x] Zapier Webhook 카카오 알림 (선택)
- [x] 개인정보 처리방침 모달
- [x] 스튜디오 소개 / 수상 경력

### 관리자 페이지 (admin.html)
- [x] 로그인 인증 (ID: admin / PW: sagye2024)
- [x] 대시보드 (통계 카드, 최근 신청, 차트)
- [x] 상담 목록 (검색, 필터, 정렬, 페이지네이션)
- [x] **Supabase CRUD** (조회/상태변경/삭제/일괄처리)
- [x] 상태 관리 (신규→연락완료→예약확정→촬영완료)
- [x] CSV / Excel 내보내기
- [x] 통계 차트 (Chart.js - 월별 추이, 상태 도넛)
- [x] 베뉴별 통계 테이블
- [x] EmailJS / Webhook 설정 UI

---

## 🔧 배포 전 필수 설정

### 1. Supabase 설정 (`js/config.js`)

```javascript
const SUPABASE_CONFIG = {
  url: 'https://YOUR_PROJECT_ID.supabase.co',  // ← 교체 필요
  anonKey: 'YOUR_ANON_PUBLIC_KEY',             // ← 교체 필요
};
```

### 2. Supabase DB 초기화
Supabase SQL Editor에서 `supabase-setup.sql` 전체 내용 실행

### 3. 배포
📖 **자세한 배포 방법**: `DEPLOY_GUIDE.md` 참고

---

## 🗄️ 데이터 모델

### consultations 테이블 (Supabase)

| 필드 | 타입 | 설명 |
|------|------|------|
| `id` | UUID | 자동 생성 PK |
| `name` | TEXT | 신청자 이름 |
| `phone` | TEXT | 연락처 |
| `email` | TEXT | 이메일 (선택) |
| `wedding_date` | DATE | 예식일 |
| `venue` | TEXT | 베뉴명 |
| `service_type` | TEXT | 서비스 종류 |
| `package_type` | TEXT | 패키지 |
| `budget` | TEXT | 예산 범위 |
| `referral` | TEXT | 유입 경로 |
| `memo` | TEXT | 추가 메모 |
| `status` | TEXT | new / contacted / reserved / completed / cancelled |
| `created_at` | TIMESTAMPTZ | 신청 시각 (자동) |
| `updated_at` | TIMESTAMPTZ | 수정 시각 (자동) |

---

## 🏗️ 아키텍처

```
[사용자/관리자 브라우저]
        ↓
[Netlify CDN 호스팅]
  index.html / admin.html / js/config.js
        ↓
[Supabase (supabase.co)]
  PostgreSQL DB + REST API + RLS 보안
        ↓ (선택)
[EmailJS] → 이메일 알림
[Zapier]  → 카카오 알림
```

---

## 🚀 진입점 (URL)

| 경로 | 설명 |
|------|------|
| `/` 또는 `/index.html` | 메인 사용자 페이지 |
| `/index.html#gallery` | 갤러리 섹션 직접 이동 |
| `/index.html#contact` | 상담 신청 섹션 직접 이동 |
| `/index.html#pricing` | 가격표 섹션 직접 이동 |
| `/admin.html` | 관리자 대시보드 |

---

## 🔒 보안

- Supabase **RLS (Row Level Security)** 활성화
- anon 키는 공개 노출 허용 (RLS가 보호)
- 관리자 페이지 비밀번호: `admin.html` → `ADMIN_CREDS` 변경 권장
- 운영 환경에서는 Supabase 인증(Auth) 도입 권장

---

## 📋 미구현 / 개선 권장 사항

- [ ] Supabase Auth 기반 관리자 인증 (현재: 로컬 비밀번호)
- [ ] 실시간 알림 (Supabase Realtime 구독)
- [ ] 이미지 업로드 (Supabase Storage)
- [ ] 네이버 지도 API 연동
- [ ] 다국어 지원 (i18n)
- [ ] PWA 전환 (오프라인 지원)

---

*최종 업데이트: 2026-04-24*
