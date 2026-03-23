# Partrunner Hub — Setup de Supabase

## SQL para ejecutar en Supabase Dashboard

Ir a: https://supabase.com/dashboard → proyecto `vcphdxneftwsqzbtxzye` → SQL Editor → New Query

### 1. Tabla lms_progress

```sql
CREATE TABLE IF NOT EXISTS lms_progress (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  user_email text NOT NULL,
  user_name text,
  week_num int NOT NULL,
  course_name text NOT NULL,
  status text DEFAULT 'pending' CHECK (status IN ('pending', 'in_progress', 'completed')),
  certificate_url text,
  completed_at timestamptz,
  created_at timestamptz DEFAULT now(),
  UNIQUE(user_id, week_num, course_name)
);

ALTER TABLE lms_progress ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read own progress" ON lms_progress
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own progress" ON lms_progress
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own progress" ON lms_progress
  FOR UPDATE USING (auth.uid() = user_id);
```

### 2. Storage bucket para certificados

```sql
INSERT INTO storage.buckets (id, name, public)
VALUES ('lms-certificates', 'lms-certificates', true)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "Users can upload certificates" ON storage.objects
  FOR INSERT WITH CHECK (
    bucket_id = 'lms-certificates' AND
    auth.uid() IS NOT NULL
  );

CREATE POLICY "Anyone can view certificates" ON storage.objects
  FOR SELECT USING (bucket_id = 'lms-certificates');
```

### 3. Upgrade v2: AI Validation + Badges + Leaderboard

Ejecutar en SQL Editor (archivo completo en `supabase/migrations.sql`):

```sql
-- AI validation columns
ALTER TABLE lms_progress ADD COLUMN IF NOT EXISTS ai_validated boolean DEFAULT false;
ALTER TABLE lms_progress ADD COLUMN IF NOT EXISTS validation_result text;

-- Badges table
CREATE TABLE IF NOT EXISTS lms_badges (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  badge_id text NOT NULL,
  earned_at timestamptz DEFAULT now(),
  UNIQUE(user_id, badge_id)
);
ALTER TABLE lms_badges ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can read badges" ON lms_badges FOR SELECT USING (true);
CREATE POLICY "Users can insert own badges" ON lms_badges FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Leaderboard: open read to all authenticated
DROP POLICY IF EXISTS "Users can read own progress" ON lms_progress;
CREATE POLICY "Authenticated can read all progress" ON lms_progress FOR SELECT USING (auth.uid() IS NOT NULL);
```

### 4. Edge Function: validate-certificate

Requiere Supabase CLI o deploy desde dashboard:

```bash
supabase functions deploy validate-certificate
supabase secrets set ANTHROPIC_API_KEY=sk-ant-...
```

El código está en `supabase/functions/validate-certificate/index.ts`.
Usa Claude Haiku 4.5 para validar que las imágenes subidas sean certificados legítimos.
Si la edge function no está desplegada, el sistema auto-aprueba certificados (graceful fallback).

### 5. Auth settings (en Dashboard > Authentication > Settings)

- Email confirmations: DESACTIVAR para que los usuarios puedan entrar sin confirmar email
  (o dejar activo si quieres validación por correo)
- Allowed redirect URLs: `https://partrunner-hub.vercel.app`
