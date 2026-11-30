
-- KuralClass AI - Phase 2
-- Classroom access policies and privileges
-- Run after 001_classroom_schema.sql

DROP POLICY IF EXISTS
"Authenticated users can view subjects"
ON public.subjects;

CREATE POLICY
"Authenticated users can view subjects"
ON public.subjects
FOR SELECT TO authenticated
USING (true);

DROP POLICY IF EXISTS
"Teachers can create classrooms"
ON public.classrooms;

CREATE POLICY
"Teachers can create classrooms"
ON public.classrooms
FOR INSERT TO authenticated
WITH CHECK (
    teacher_id = (SELECT auth.uid())
    AND EXISTS (
        SELECT 1
        FROM public.profiles
        WHERE id = (SELECT auth.uid())
          AND role = 'teacher'
    )
);

DROP POLICY IF EXISTS
"Teachers can view own classrooms"
ON public.classrooms;

CREATE POLICY
"Teachers can view own classrooms"
ON public.classrooms
FOR SELECT TO authenticated
USING (teacher_id = (SELECT auth.uid()));

DROP POLICY IF EXISTS
"Students can view own memberships"
ON public.classroom_members;

CREATE POLICY
"Students can view own memberships"
ON public.classroom_members
FOR SELECT TO authenticated
USING (student_id = (SELECT auth.uid()));

-- Students must join using the secure RPC function.
DROP POLICY IF EXISTS
"Students can join classrooms"
ON public.classroom_members;

GRANT USAGE ON SCHEMA public TO authenticated;

GRANT SELECT ON public.subjects TO authenticated;
GRANT SELECT, INSERT ON public.classrooms TO authenticated;
GRANT SELECT ON public.classroom_members TO authenticated;

REVOKE INSERT, UPDATE, DELETE
ON public.classroom_members FROM authenticated;

REVOKE UPDATE, DELETE
ON public.classrooms FROM authenticated;

REVOKE INSERT, UPDATE, DELETE
ON public.subjects FROM authenticated;
