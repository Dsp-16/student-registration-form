-- Create students table for student registration system
CREATE TABLE IF NOT EXISTS public.students (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id text UNIQUE NOT NULL,
  full_name text NOT NULL,
  email text UNIQUE NOT NULL,
  phone text NOT NULL,
  date_of_birth date NOT NULL,
  course text NOT NULL,
  address text NOT NULL,
  created_at timestamptz DEFAULT now() NOT NULL,
  updated_at timestamptz DEFAULT now() NOT NULL
);

-- Enable Row Level Security
ALTER TABLE public.students ENABLE ROW LEVEL SECURITY;

-- Create policies for public access (no auth required for this demo)
CREATE POLICY "Allow public read access" 
ON public.students 
FOR SELECT 
USING (true);

CREATE POLICY "Allow public insert" 
ON public.students 
FOR INSERT 
WITH CHECK (true);

CREATE POLICY "Allow public update" 
ON public.students 
FOR UPDATE 
USING (true);

CREATE POLICY "Allow public delete" 
ON public.students 
FOR DELETE 
USING (true);

-- Create function to update timestamps
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger for automatic timestamp updates
CREATE TRIGGER update_students_updated_at
BEFORE UPDATE ON public.students
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- Create function to generate student ID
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
$$ LANGUAGE plpgsql;