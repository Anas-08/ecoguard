-- ==============================================================================
-- ECOGUARD DATABASE SCHEMA & POSTGRESQL TABLES (SUPABASE COMPATIBLE)
-- ==============================================================================

-- 1. Enable UUID Extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. GUARDIAN PROFILES TABLE
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    handle TEXT UNIQUE NOT NULL,
    avatar_url TEXT,
    city TEXT DEFAULT 'Surat',
    country TEXT DEFAULT 'India',
    guardian_level INTEGER DEFAULT 1,
    eco_points INTEGER DEFAULT 100,
    xp_current INTEGER DEFAULT 0,
    xp_next_level INTEGER DEFAULT 1000,
    rank_title TEXT DEFAULT 'Novice Eco Sentinel',
    waste_recovered_kg NUMERIC DEFAULT 0,
    cleanup_events_joined INTEGER DEFAULT 0,
    reports_submitted INTEGER DEFAULT 0,
    reports_verified INTEGER DEFAULT 0,
    trees_protected INTEGER DEFAULT 0,
    volunteer_hours NUMERIC DEFAULT 0,
    carbon_offset_kg NUMERIC DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. REPORTS TABLE (CRYPTOGRAPHIC INCIDENT REGISTRY)
CREATE TABLE IF NOT EXISTS public.reports (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tracking_number TEXT UNIQUE NOT NULL,
    user_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
    title TEXT NOT NULL,
    category TEXT NOT NULL,
    severity TEXT NOT NULL CHECK (severity IN ('LOW', 'MODERATE', 'HIGH', 'CRITICAL')),
    status TEXT NOT NULL DEFAULT 'RECEIVED' CHECK (status IN ('RECEIVED', 'VERIFYING', 'ASSIGNED', 'IN PROGRESS', 'RESOLVED')),
    description TEXT NOT NULL,
    image_url TEXT NOT NULL,
    resolution_proof_url TEXT,
    lat NUMERIC NOT NULL,
    lng NUMERIC NOT NULL,
    address TEXT NOT NULL,
    city TEXT NOT NULL,
    country TEXT NOT NULL,
    ai_analyzed BOOLEAN DEFAULT false,
    ai_confidence NUMERIC,
    ai_detected_issue TEXT,
    ai_composition JSONB,
    estimated_volume_kg NUMERIC,
    verified_count INTEGER DEFAULT 1,
    assigned_squad TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 4. REPORT TIMELINE EVENTS
CREATE TABLE IF NOT EXISTS public.report_timeline (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    report_id UUID REFERENCES public.reports(id) ON DELETE CASCADE NOT NULL,
    status TEXT NOT NULL,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    actor_name TEXT NOT NULL,
    actor_role TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 5. ECO MISSIONS TABLE
CREATE TABLE IF NOT EXISTS public.missions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    frequency TEXT NOT NULL CHECK (frequency IN ('DAILY', 'WEEKLY', 'COMMUNITY', 'GLOBAL')),
    category TEXT NOT NULL,
    reward_points INTEGER NOT NULL,
    xp_reward INTEGER NOT NULL,
    target INTEGER NOT NULL,
    unit TEXT NOT NULL,
    icon TEXT NOT NULL,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 6. RESTORATION PROJECTS TABLE
CREATE TABLE IF NOT EXISTS public.projects (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    code TEXT UNIQUE NOT NULL,
    title TEXT NOT NULL,
    category TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'IN PROGRESS',
    lat NUMERIC NOT NULL,
    lng NUMERIC NOT NULL,
    location_name TEXT NOT NULL,
    city TEXT NOT NULL,
    country TEXT NOT NULL,
    waste_collected_kg NUMERIC DEFAULT 0,
    waste_target_kg NUMERIC NOT NULL,
    volunteers_joined INTEGER DEFAULT 0,
    volunteer_target INTEGER NOT NULL,
    start_date DATE NOT NULL,
    target_end_date DATE NOT NULL,
    before_image TEXT NOT NULL,
    after_image TEXT,
    description TEXT NOT NULL,
    supplies_needed TEXT[],
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 7. COMMUNITY POSTS TABLE
CREATE TABLE IF NOT EXISTS public.community_posts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    author_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
    content TEXT NOT NULL,
    images TEXT[],
    location TEXT NOT NULL,
    impact_highlight_type TEXT,
    impact_highlight_value TEXT,
    respect_count INTEGER DEFAULT 0,
    rapid_count INTEGER DEFAULT 0,
    inspire_count INTEGER DEFAULT 0,
    verify_count INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 8. ROW LEVEL SECURITY (RLS) POLICIES
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reports ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.report_timeline ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.missions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.community_posts ENABLE ROW LEVEL SECURITY;

-- Allow public read access to all telemetry tables
CREATE POLICY "Public Read Profiles" ON public.profiles FOR SELECT USING (true);
CREATE POLICY "Public Read Reports" ON public.reports FOR SELECT USING (true);
CREATE POLICY "Public Read Timeline" ON public.report_timeline FOR SELECT USING (true);
CREATE POLICY "Public Read Missions" ON public.missions FOR SELECT USING (true);
CREATE POLICY "Public Read Projects" ON public.projects FOR SELECT USING (true);
CREATE POLICY "Public Read Posts" ON public.community_posts FOR SELECT USING (true);

-- Allow authenticated users to insert reports and posts
CREATE POLICY "Users can create reports" ON public.reports FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can create posts" ON public.community_posts FOR INSERT WITH CHECK (auth.uid() = author_id);
