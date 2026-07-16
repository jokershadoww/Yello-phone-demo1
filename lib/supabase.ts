import { createClient } from '@supabase/supabase-js';

// اضف المتغيرات إلى Vercel Environment Variables لاحقاً
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'your-project-url';
const supabaseKey = process.env.SUPABASE_SERVICE_KEY || 'your-service-key';

export const supabase = createClient(supabaseUrl, supabaseKey);
