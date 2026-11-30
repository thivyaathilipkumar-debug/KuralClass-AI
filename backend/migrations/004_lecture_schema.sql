
-- KuralClass AI - Phase 3
-- Lecture and lecture notes database schema
-- Requires the classrooms table from Phase 2

CREATE TABLE IF NOT EXISTS public.lectures (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    classroom_id UUID NOT NULL
        REFERENCES public.classrooms(id)
        ON DELETE CASCADE,
    title TEXT NOT NULL,
    description TEXT,
    lecture_date TIMESTAMPTZ DEFAULT NOW(),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.lecture_notes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    lecture_id UUID NOT NULL
        REFERENCES public.lectures(id)
        ON DELETE CASCADE,
    content TEXT NOT NULL,
    language TEXT NOT NULL DEFAULT 'Tamil',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.lectures ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.lecture_notes ENABLE ROW LEVEL SECURITY;
