import { createClient } from '@supabase/supabase-js'
import { env } from './env'

// 더미 Supabase 설정 (환경변수가 없을 때 사용)
const DUMMY_SUPABASE_URL = 'https://dummy.supabase.co'
const DUMMY_SUPABASE_ANON_KEY = 'dummy_anon_key'

// 환경변수가 설정되어 있는지 확인
const supabaseUrl = env.supabase.url || DUMMY_SUPABASE_URL
const supabaseAnonKey = env.supabase.anonKey || DUMMY_SUPABASE_ANON_KEY

if (!env.supabase.url || !env.supabase.anonKey) {
  console.warn('⚠️ Supabase 환경변수가 설정되지 않았습니다. 더미 설정을 사용합니다.')
  console.warn('📖 ENV_SETUP_GUIDE.md 파일을 참고하여 실제 Supabase를 설정해주세요')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// 서버 컴포넌트용 클라이언트
export const createServerSupabaseClient = () => {
  return createClient(supabaseUrl, supabaseAnonKey)
}