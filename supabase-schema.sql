-- Products table (service packages)
CREATE TABLE IF NOT EXISTS products (
    id BIGSERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    price TEXT NOT NULL,
    description TEXT,
    image_url TEXT,
    status TEXT DEFAULT 'in_stock',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
);

-- Features table
CREATE TABLE IF NOT EXISTS features (
    id BIGSERIAL PRIMARY KEY,
    title TEXT NOT NULL,
    text TEXT NOT NULL,
    icon TEXT,
    order_index INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
);

-- Banner ads table
CREATE TABLE IF NOT EXISTS banner_ads (
    id BIGSERIAL PRIMARY KEY,
    text TEXT NOT NULL,
    is_active BOOLEAN DEFAULT true,
    order_index INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
);

-- Hero messages table
CREATE TABLE IF NOT EXISTS hero_messages (
    id BIGSERIAL PRIMARY KEY,
    message TEXT NOT NULL,
    order_index INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
);

-- Insert default service packages
INSERT INTO products (name, price, description, status) VALUES
('STARTER PAGE', '₪1,499', 'Single responsive landing page with contact form, mobile-optimized design, and basic SEO setup. Perfect for freelancers and small businesses.', 'in_stock'),
('BUSINESS PRO', '₪2,999', 'Multi-section landing page with animations, A/B testing setup, analytics integration, and conversion-optimized copy. Ideal for growing businesses.', 'in_stock'),
('E-COMMERCE LAUNCH', '₪4,999', 'Full e-commerce landing page with product showcases, payment gateway integration, inventory display, and advanced conversion funnels.', 'in_stock'),
('FULL BRAND SUITE', '₪7,999', 'Complete branding package: landing page, logo design, social media assets, email templates, and ongoing monthly optimization.', 'in_stock'),
('CAMPAIGN BLITZ', '₪3,499', 'High-impact campaign landing page with countdown timers, urgency elements, lead magnets, and ad platform pixel integration.', 'in_stock'),
('ENTERPRISE CUSTOM', '₪12,999+', 'Fully custom enterprise solution with dedicated project manager, API integrations, multi-language support, and priority SLA.', 'in_stock')
ON CONFLICT DO NOTHING;

-- Insert default features
INSERT INTO features (title, text, order_index) VALUES
('BLAZING FAST', 'Optimized code for sub-2-second load times', 1),
('CONVERSION FOCUSED', 'Data-driven design that turns visitors into customers', 2),
('MOBILE FIRST', 'Pixel-perfect responsive design on every device', 3),
('SEO OPTIMIZED', 'Built-in best practices to rank higher on Google', 4)
ON CONFLICT DO NOTHING;

-- Insert default banner ads
INSERT INTO banner_ads (text, is_active, order_index) VALUES
('🚀 LAUNCH SPECIAL: 20% OFF ALL PACKAGES — LIMITED TIME 🚀', true, 1),
('✨ OVER 200+ LANDING PAGES DELIVERED SUCCESSFULLY ✨', true, 2),
('🎯 AVERAGE 3.5X CONVERSION RATE INCREASE FOR OUR CLIENTS 🎯', true, 3),
('💎 FREE CONSULTATION — LET US ANALYZE YOUR CURRENT SITE 💎', true, 4),
('⚡ FAST TURNAROUND — YOUR PAGE LIVE IN 7 DAYS ⚡', true, 5)
ON CONFLICT DO NOTHING;

-- Insert default hero messages
INSERT INTO hero_messages (message, order_index) VALUES
('INITIALIZING LAUNCHPAD.DEV SYSTEM...', 1),
('Analyzing your business requirements...', 2),
('Loading conversion frameworks...', 3),
('Deploying design protocols...', 4),
('System ready. We build landing pages that convert.', 5)
ON CONFLICT DO NOTHING;

-- Enable Row Level Security (RLS)
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE features ENABLE ROW LEVEL SECURITY;
ALTER TABLE banner_ads ENABLE ROW LEVEL SECURITY;
ALTER TABLE hero_messages ENABLE ROW LEVEL SECURITY;

-- Create policies to allow public read access
CREATE POLICY "Allow public read access on products" ON products
    FOR SELECT USING (true);

CREATE POLICY "Allow public read access on features" ON features
    FOR SELECT USING (true);

CREATE POLICY "Allow public read access on banner_ads" ON banner_ads
    FOR SELECT USING (is_active = true);

CREATE POLICY "Allow public read access on hero_messages" ON hero_messages
    FOR SELECT USING (true);
