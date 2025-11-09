-- Fix function search path security warnings with CASCADE
DROP FUNCTION IF EXISTS public.update_updated_at_column() CASCADE;
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

-- Recreate the trigger
CREATE TRIGGER update_students_updated_at
BEFORE UPDATE ON public.students
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- Fix generate_student_id function
DROP FUNCTION IF EXISTS public.generate_student_id();
CREATE OR REPLACE FUNCTION public.generate_student_id()
RETURNS text AS $$
DECLARE
  new_id text;
  year_prefix text;
BEGIN
  year_prefix := TO_CHAR(NOW(), 'YY');
  new_id := 'STU' || year_prefix || LPAD((FLOOR(RANDOM() * 10000))::text, 4, '0');
  RETURN new_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;