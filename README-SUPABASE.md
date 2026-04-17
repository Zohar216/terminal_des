# Supabase Setup Instructions

## 1. Install Dependencies

```bash
npm install
```

## 2. Set Up Environment Variables

Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
SUPABASE_KEY=your_service_role_key_here
```

You can find these keys in your Supabase project settings under API.

## 3. Create Tables in Supabase

1. Go to your Supabase dashboard
2. Navigate to SQL Editor
3. Copy and paste the contents of `supabase-schema.sql`
4. Run the SQL script

This will create:
- `products` table - for storing products
- `features` table - for store features
- `banner_ads` table - for banner advertisements
- `hero_messages` table - for hero section messages

## 4. Add Products

You can add products directly in the Supabase dashboard:

1. Go to Table Editor
2. Select the `products` table
3. Click "Insert row"
4. Fill in:
   - `name` - Product name
   - `price` - Product price (e.g., "$299")
   - `description` - Product description
   - `status` - "in_stock" or "out_of_stock"
   - `image_url` - (optional) URL to product image

## 5. Manage Other Data

- **Features**: Add/edit in the `features` table
- **Banner Ads**: Add/edit in the `banner_ads` table (set `is_active` to true/false)
- **Hero Messages**: Add/edit in the `hero_messages` table

## 6. Row Level Security (RLS)

The schema includes RLS policies that allow public read access. If you need to restrict access or allow writes, you'll need to create additional policies in Supabase.

## Notes

- All tables have `created_at` timestamps
- Products have an `updated_at` timestamp
- Banner ads can be activated/deactivated with the `is_active` field
- Use `order_index` to control the display order

