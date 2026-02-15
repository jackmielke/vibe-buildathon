
-- Create projects table for the buildathon showcase
CREATE TABLE public.projects (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  url TEXT NOT NULL,
  title TEXT,
  description TEXT,
  og_image TEXT,
  submitted_by TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;

-- Anyone can view projects (public showcase)
CREATE POLICY "Anyone can view projects"
  ON public.projects FOR SELECT
  USING (true);

-- Anyone can insert projects (no auth required for event)
CREATE POLICY "Anyone can submit projects"
  ON public.projects FOR INSERT
  WITH CHECK (true);

-- Enable realtime so new submissions appear live
ALTER PUBLICATION supabase_realtime ADD TABLE public.projects;
