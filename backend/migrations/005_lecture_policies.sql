
-- KuralClass AI - Phase 3
-- Lecture and notes access-control policies

ALTER TABLE public.lectures ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.lecture_notes ENABLE ROW LEVEL SECURITY;

-- Teacher can create lectures in owned classrooms
CREATE POLICY "Teachers can create lectures"
ON public.lectures
FOR INSERT TO authenticated
WITH CHECK (
    EXISTS (
        SELECT 1
        FROM public.classrooms c
        WHERE c.id = classroom_id
          AND c.teacher_id = auth.uid()
    )
);

-- Teachers and enrolled students can view lectures
CREATE POLICY "Classroom users can view lectures"
ON public.lectures
FOR SELECT TO authenticated
USING (
    EXISTS (
        SELECT 1
        FROM public.classrooms c
        WHERE c.id = classroom_id
          AND c.teacher_id = auth.uid()
    )
    OR EXISTS (
        SELECT 1
        FROM public.classroom_members cm
        WHERE cm.classroom_id = classroom_id
          AND cm.student_id = auth.uid()
    )
);

-- Teacher can create notes for lectures in owned classrooms
CREATE POLICY "Teachers can create lecture notes"
ON public.lecture_notes
FOR INSERT TO authenticated
WITH CHECK (
    EXISTS (
        SELECT 1
        FROM public.lectures l
        JOIN public.classrooms c
          ON c.id = l.classroom_id
        WHERE l.id = lecture_id
          AND c.teacher_id = auth.uid()
    )
);

-- Notes are visible only when the parent lecture is visible
CREATE POLICY "Classroom users can view lecture notes"
ON public.lecture_notes
FOR SELECT TO authenticated
USING (
    EXISTS (
        SELECT 1
        FROM public.lectures l
        WHERE l.id = lecture_id
    )
);

GRANT SELECT, INSERT ON public.lectures TO authenticated;
GRANT SELECT, INSERT ON public.lecture_notes TO authenticated;

REVOKE UPDATE, DELETE ON public.lectures FROM authenticated;
REVOKE UPDATE, DELETE ON public.lecture_notes FROM authenticated;
