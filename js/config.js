// ============================================================
// 사계절 스튜디오 - Supabase 설정 파일
// ============================================================
// ⚠️  아래 두 값을 Supabase 프로젝트 설정에서 복사해 교체하세요
//     Supabase 대시보드 → Project Settings → API
// ============================================================

const SUPABASE_CONFIG = {
  // Supabase 프로젝트 URL (예: https://abcdefghij.supabase.co)
  url: 'https://pgglohivblzjganxocpz.supabase.co',

  // anon/public 키 (공개 키, 노출되어도 RLS가 보호)
  anonKey: 'sb_publishable_zKzItbodl8j1FycrlSWLlQ_i9F288Qm',
};

// ============================================================
// EmailJS 설정 (이메일 알림 - 선택사항)
// emailjs.com 가입 후 아래 값을 교체하세요
// ============================================================
const EMAILJS_CONFIG = {
  serviceId:  'service_sagye',      // EmailJS > Email Services
  templateId: 'template_consult',   // EmailJS > Email Templates
  publicKey:  'YciwVqY_ZDRW0kwxr', // EmailJS > Account > Public Key
};

// ============================================================
// Kakao/Zapier 웹훅 설정 (카카오 알림 - 선택사항)
// Zapier에서 Webhook + KakaoTalk 연동 후 URL 교체
// ============================================================
const KAKAO_WEBHOOK_URL = 'YOUR_ZAPIER_WEBHOOK_URL';
