import { createClient } from '@supabase/supabase-js'
import { env } from './env'

// 환경변수가 설정되어 있는지 확인
if (!env.supabase.url || !env.supabase.anonKey) {
  console.error('❌ Supabase 환경변수가 설정되지 않았습니다!')
  console.error('📖 ENV_SETUP_GUIDE.md 파일을 참고하여 설정해주세요')
}

export const supabase = createClient(env.supabase.url, env.supabase.anonKey)

// 서버 컴포넌트용 클라이언트
export const createServerSupabaseClient = () => {
  return createClient(env.supabase.url, env.supabase.anonKey)
}