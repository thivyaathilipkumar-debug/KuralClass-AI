
-- KuralClass AI - Phase 2
-- Secure classroom joining function

CREATE OR REPLACE FUNCTION public.join_classroom(
    p_class_code TEXT
)
RETURNS UUID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
    v_student_id UUID;
    v_classroom_id UUID;
BEGIN
    v_student_id := auth.uid();

    IF v_student_id IS NULL THEN
        RAISE EXCEPTION 'Authentication required';
    END IF;

    IF NOT EXISTS (
        SELECT 1
        FROM public.profiles
        WHERE id = v_student_id
          AND role = 'student'
    ) THEN
        RAISE EXCEPTION 'Only students can join classrooms';
    END IF;

    SELECT id INTO v_classroom_id
    FROM public.classrooms
    WHERE class_code = UPPER(TRIM(p_class_code));

    IF v_classroom_id IS NULL THEN
        RAISE EXCEPTION 'Invalid classroom code';
    END IF;

    INSERT INTO public.classroom_members (
        classroom_id,
        student_id
    )
    VALUES (
        v_classroom_id,
        v_student_id
    )
    ON CONFLICT (classroom_id, student_id)
    DO NOTHING;

    RETURN v_classroom_id;
END;
$$;

REVOKE ALL ON FUNCTION public.join_classroom(TEXT)
FROM PUBLIC;

REVOKE ALL ON FUNCTION public.join_classroom(TEXT)
FROM anon;

GRANT EXECUTE ON FUNCTION public.join_classroom(TEXT)
TO authenticated;
