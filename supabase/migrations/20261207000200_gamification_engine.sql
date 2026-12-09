
-- ==========================================
-- MOODMAP CENTRAL GAMIFICATION ENGINE
-- ==========================================

CREATE TABLE IF NOT EXISTS public.user_gamification (
    user_id UUID PRIMARY KEY REFERENCES auth.users(id)
        ON DELETE CASCADE,
    total_xp INTEGER NOT NULL DEFAULT 0
        CHECK (total_xp >= 0),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.xp_transactions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES auth.users(id)
        ON DELETE CASCADE,
    activity_key TEXT NOT NULL,
    activity_type TEXT NOT NULL,
    xp_earned INTEGER NOT NULL CHECK (xp_earned > 0),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT unique_user_activity
        UNIQUE (user_id, activity_key)
);

-- ==========================================
-- INDEX
-- ==========================================

CREATE INDEX IF NOT EXISTS idx_xp_user
ON public.xp_transactions(user_id);

CREATE INDEX IF NOT EXISTS idx_xp_created
ON public.xp_transactions(created_at DESC);

-- ==========================================
-- ROW LEVEL SECURITY
-- ==========================================

ALTER TABLE public.user_gamification
ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.xp_transactions
ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users view own gamification"
ON public.user_gamification;

CREATE POLICY "Users view own gamification"
ON public.user_gamification
FOR SELECT
TO authenticated
USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users view own XP history"
ON public.xp_transactions;

CREATE POLICY "Users view own XP history"
ON public.xp_transactions
FOR SELECT
TO authenticated
USING (auth.uid() = user_id);

-- ==========================================
-- CENTRAL XP REWARD FUNCTION
-- ==========================================

CREATE OR REPLACE FUNCTION public.award_gamification_xp(
    p_source TEXT,
    p_reference TEXT DEFAULT NULL
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
DECLARE
    v_user_id UUID;
    v_activity_key TEXT;
    v_xp INTEGER;
    v_total_xp INTEGER;
    v_level INTEGER;
    v_inserted INTEGER;
    v_today DATE;
BEGIN
    v_user_id := auth.uid();

    IF v_user_id IS NULL THEN
        RAISE EXCEPTION 'Authentication required';
    END IF;

    v_today := (NOW() AT TIME ZONE 'Asia/Jakarta')::DATE;

    -- ======================================
    -- VALIDATE ACTIVITY & SET SERVER XP
    -- ======================================

    CASE p_source

        WHEN 'learn' THEN
            IF p_reference IS NULL
               OR LENGTH(TRIM(p_reference)) = 0
               OR LENGTH(p_reference) > 150 THEN
                RAISE EXCEPTION 'Invalid material reference';
            END IF;

            v_xp := 20;
            v_activity_key := 'learn:' || TRIM(p_reference);

        WHEN 'daily_quest' THEN
            v_xp := 10;
            v_activity_key := 'daily_quest:' || v_today::TEXT;

        WHEN 'rest_breathing' THEN
            v_xp := 10;
            v_activity_key := 'rest_breathing:' || v_today::TEXT;

        WHEN 'rest_grounding' THEN
            v_xp := 10;
            v_activity_key := 'rest_grounding:' || v_today::TEXT;

        WHEN 'rest_journal' THEN
            v_xp := 10;
            v_activity_key := 'rest_journal:' || v_today::TEXT;

        WHEN 'rest_selfcare' THEN
            v_xp := 5;
            v_activity_key := 'rest_selfcare:' || v_today::TEXT;

        ELSE
            RAISE EXCEPTION 'Unsupported activity';
    END CASE;

    -- ======================================
    -- PREVENT DUPLICATE CLAIMS
    -- ======================================

    PERFORM pg_advisory_xact_lock(
        hashtextextended(v_user_id::TEXT, 0)
    );

    INSERT INTO public.xp_transactions (
        user_id,
        activity_key,
        activity_type,
        xp_earned
    )
    VALUES (
        v_user_id,
        v_activity_key,
        p_source,
        v_xp
    )
    ON CONFLICT (user_id, activity_key)
    DO NOTHING;

    GET DIAGNOSTICS v_inserted = ROW_COUNT;

    -- ======================================
    -- UPDATE TOTAL XP
    -- ======================================

    IF v_inserted = 1 THEN

        INSERT INTO public.user_gamification (
            user_id,
            total_xp
        )
        VALUES (
            v_user_id,
            v_xp
        )
        ON CONFLICT (user_id)
        DO UPDATE SET
            total_xp =
                user_gamification.total_xp + EXCLUDED.total_xp,
            updated_at = NOW();

    END IF;

    SELECT total_xp
    INTO v_total_xp
    FROM public.user_gamification
    WHERE user_id = v_user_id;

    v_total_xp := COALESCE(v_total_xp, 0);

    -- One level for every 200 XP
    v_level := FLOOR(v_total_xp::NUMERIC / 200) + 1;

    RETURN JSONB_BUILD_OBJECT(
        'success', TRUE,
        'already_claimed', v_inserted = 0,
        'xp_awarded', CASE WHEN v_inserted = 1 THEN v_xp ELSE 0 END,
        'total_xp', v_total_xp,
        'level', v_level
    );
END;
$$;

-- ==========================================
-- FUNCTION PERMISSIONS
-- ==========================================

REVOKE ALL ON FUNCTION
public.award_gamification_xp(TEXT, TEXT)
FROM PUBLIC;

GRANT EXECUTE ON FUNCTION
public.award_gamification_xp(TEXT, TEXT)
TO authenticated;

GRANT SELECT ON public.user_gamification
TO authenticated;

GRANT SELECT ON public.xp_transactions
TO authenticated;
