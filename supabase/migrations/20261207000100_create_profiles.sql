
-- =====================================================
-- MOODMAP
-- PHASE 2.1 - PROFILES TABLE & RLS
-- =====================================================

-- 1. CREATE PROFILES TABLE

CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id)
        ON DELETE CASCADE,

    full_name TEXT NOT NULL DEFAULT '',

    username TEXT UNIQUE,

    avatar_url TEXT,

    education_level TEXT,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT profiles_full_name_length
        CHECK (char_length(full_name) <= 80),

    CONSTRAINT profiles_username_length
        CHECK (
            username IS NULL
            OR char_length(btrim(username)) BETWEEN 3 AND 24
        ),

    CONSTRAINT profiles_education_length
        CHECK (
            education_level IS NULL
            OR char_length(education_level) <= 30
        )
);

-- 2. UNIQUE USERNAME (CASE INSENSITIVE)

CREATE UNIQUE INDEX IF NOT EXISTS
profiles_username_lower_unique
ON public.profiles (LOWER(username))
WHERE username IS NOT NULL;

-- 3. ENABLE ROW LEVEL SECURITY

ALTER TABLE public.profiles
ENABLE ROW LEVEL SECURITY;

-- 4. REMOVE OLD POLICIES IF EXIST

DROP POLICY IF EXISTS
"Users can view own profile"
ON public.profiles;

DROP POLICY IF EXISTS
"Users can update own profile"
ON public.profiles;

-- 5. SELECT POLICY

CREATE POLICY "Users can view own profile"
ON public.profiles
FOR SELECT
TO authenticated
USING (
    (SELECT auth.uid()) = id
);

-- 6. UPDATE POLICY

CREATE POLICY "Users can update own profile"
ON public.profiles
FOR UPDATE
TO authenticated
USING (
    (SELECT auth.uid()) = id
)
WITH CHECK (
    (SELECT auth.uid()) = id
);

-- 7. DATABASE PERMISSIONS

GRANT SELECT ON public.profiles TO authenticated;

GRANT UPDATE (
    full_name,
    username,
    avatar_url,
    education_level
)
ON public.profiles TO authenticated;

-- 8. AUTOMATIC PROFILE CREATION
-- Profile dibuat otomatis ketika user mendaftar.

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
BEGIN

    INSERT INTO public.profiles (
        id,
        full_name
    )
    VALUES (
        NEW.id,
        COALESCE(
            NULLIF(
                BTRIM(NEW.raw_user_meta_data ->> 'full_name'),
                ''
            ),
            ''
        )
    )
    ON CONFLICT (id) DO NOTHING;

    RETURN NEW;

END;
$$;

-- 9. CREATE AUTH TRIGGER

DROP TRIGGER IF EXISTS
on_auth_user_created
ON auth.users;

CREATE TRIGGER on_auth_user_created
AFTER INSERT ON auth.users
FOR EACH ROW
EXECUTE FUNCTION public.handle_new_user();

-- 10. AUTOMATIC UPDATED_AT

CREATE OR REPLACE FUNCTION public.update_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
SET search_path = ''
AS $$
BEGIN

    NEW.updated_at = NOW();

    RETURN NEW;

END;
$$;

DROP TRIGGER IF EXISTS
set_profiles_updated_at
ON public.profiles;

CREATE TRIGGER set_profiles_updated_at
BEFORE UPDATE ON public.profiles
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at();

-- =====================================================
-- MIGRATION COMPLETE
-- =====================================================
