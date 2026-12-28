CREATE TABLE IF NOT EXISTS public.clearchamber_cases (
    case_id             UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    mode                TEXT NOT NULL CHECK (mode IN ('b2c_citizen', 'b2b_firm')),
    pack_id             TEXT NOT NULL DEFAULT 'IN-CPA-2019',
    raw_input           TEXT NOT NULL,
    plain_summary       TEXT,
    detected_jargon     JSONB DEFAULT '[]'::jsonb,
    next_vaidha_date    DATE,
    human_review_locked BOOLEAN NOT NULL DEFAULT TRUE,
    created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

GRANT SELECT, INSERT, UPDATE ON public.clearchamber_cases TO anon, authenticated;
