
-- KuralClass AI - Phase 3
-- Allow enrolled students to view their classrooms

DROP POLICY IF EXISTS
"Students can view joined classrooms"
ON public.classrooms;

CREATE POLICY "Students can view joined classrooms"
ON public.classrooms
FOR SELECT
TO authenticated
USING (
    EXISTS (
        SELECT 1
        FROM public.classroom_members cm
        WHERE cm.classroom_id = classrooms.id
          AND cm.student_id = (SELECT auth.uid())
    )
);
