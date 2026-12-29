# Gold Diamond E-Commerce - Supabase Integration

Complete integration of Supabase for authentication, database, and file storage in the Gold Diamond e-commerce website.

## 🚀 Features

- ✅ **User Authentication** - Sign up, sign in, sign out, password recovery
- ✅ **Order Management** - Create and track customer orders
- ✅ **Montage Requests** - Custom product requests with file uploads
- ✅ **File Storage** - Secure file uploads to Supabase Storage
- ✅ **Row Level Security** - Users can only access their own data
- ✅ **Order History** - View past orders and montage status

## 📋 Prerequisites

- Supabase account ([sign up here](https://supabase.com))
- Node.js (optional, for local development)
- Modern web browser

## 🛠️ Setup Instructions

### 1. Supabase Project Setup

1. Go to [Supabase Dashboard](https://app.supabase.com)
2. Create a new project or use existing one
3. Note your project URL and API keys

### 2. Database Setup

1. In Supabase Dashboard, go to **SQL Editor**
2. Run the database schema:
   ```sql
   -- Copy and paste contents from: supabase/database-schema.sql
   ```
3. Run the storage bucket configuration:
   ```sql
   -- Copy and paste contents from: supabase/storage-buckets.sql
   ```

### 3. Environment Configuration

1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```

2. Update `.env` with your Supabase credentials:
   ```env
   SUPABASE_URL=https://your-project.supabase.co
   SUPABASE_ANON_KEY=your_anon_key_here
   SUPABASE_SERVICE_ROLE_KEY=your_service_role_key_here
   ```

3. Update `js/supabase-config.js` with your credentials:
   ```javascript
   const SUPABASE_URL = 'https://your-project.supabase.co';
   const SUPABASE_ANON_KEY = 'your_anon_key_here';
   ```

### 4. Install Dependencies (Optional)

If you want to use npm for development:

```bash
npm install
```

### 5. Run Locally

**Option 1: Using Live Server (Recommended)**
```bash
npm run dev
```

**Option 2: Using Python**
```bash
python -m http.server 3000
```

**Option 3: Using any local server**
- Open `index.html` in your browser via a local server

> ⚠️ **Important**: Do not open HTML files directly (file://). Use a local server to avoid CORS issues.

## 📁 Project Structure

```
├── supabase/
│   ├── database-schema.sql      # Database tables and RLS policies
│   └── storage-buckets.sql      # Storage bucket configuration
├── js/
│   ├── supabase-config.js       # Supabase client initialization
│   ├── auth.js                  # Authentication functions
│   ├── auth-guard.js            # Page protection
│   └── checkout-handler.js      # Checkout and file upload
├── login.html                   # Login page
├── register.html                # Registration page
├── checkout.html                # Checkout page (to be updated)
├── order-history.html           # Order history (to be created)
├── .env.example                 # Environment variables template
├── package.json                 # Dependencies
└── SUPABASE_README.md          # This file
```

## 🔐 Security

### Row Level Security (RLS)

All tables have RLS enabled with policies that ensure:
- Users can only view their own orders
- Users can only create orders for themselves
- Users can only update their own pending orders

### File Storage Security

- Files are stored in private buckets
- Users can only upload to their own folder
- Users can only access their own files
- File size limit: 50MB
- Allowed file types: Images, PDFs, Videos, ZIP files

### API Keys

- **Anon Key**: Safe to use in client-side code
- **Service Role Key**: NEVER expose in client-side code
  - Only use in server-side functions
  - Keep in `.env` file
  - Add `.env` to `.gitignore`

## 📝 Usage

### Authentication

**Sign Up:**
```javascript
const result = await Auth.signUp(email, password, {
    full_name: 'John Doe'
});
```

**Sign In:**
```javascript
const result = await Auth.signIn(email, password);
```

**Sign Out:**
```javascript
const result = await Auth.signOut();
```

**Password Recovery:**
```javascript
const result = await Auth.resetPassword(email);
```

### Checkout with File Upload

```javascript
const checkoutData = {
    totalAmount: 299.99,
    currency: 'USD',
    items: cartItems,
    shippingAddress: {...},
    customerName: 'John Doe',
    customerPhone: '+1234567890',
    files: fileList, // FileList from input
    montageDescription: 'Custom design request'
};

const result = await CheckoutHandler.completeCheckout(checkoutData);
```

### Fetch User Orders

```javascript
const { data: orders, error } = await supabaseClient
    .from('orders')
    .select('*, montages(*)')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false });
```

## 🔄 Database Schema

### Orders Table

| Column | Type | Description |
|--------|------|-------------|
| id | UUID | Primary key |
| user_id | UUID | Foreign key to auth.users |
| total_amount | DECIMAL | Order total |
| currency | VARCHAR | Currency code (USD, EUR, etc.) |
| status | VARCHAR | Order status (pending, processing, completed) |
| items | JSONB | Cart items |
| shipping_address | JSONB | Shipping details |
| created_at | TIMESTAMPTZ | Order creation time |

### Montages Table

| Column | Type | Description |
|--------|------|-------------|
| id | UUID | Primary key |
| order_id | UUID | Foreign key to orders |
| user_id | UUID | Foreign key to auth.users |
| description | TEXT | Montage description |
| requested_assets | JSONB | Requested specifications |
| storage_paths | JSONB | Uploaded file paths |
| status | VARCHAR | Status (pending, processing, done) |
| created_at | TIMESTAMPTZ | Request creation time |

## 🧪 Testing

### Test Authentication

1. Go to `register.html`
2. Create a new account
3. Check email for confirmation
4. Login at `login.html`
5. Verify redirect to home page

### Test Checkout

1. Add items to cart
2. Go to checkout
3. Fill in shipping details
4. Upload files (optional)
5. Submit order
6. Verify order created in Supabase Dashboard

### Test RLS Policies

1. Create two user accounts
2. Create orders with both accounts
3. Verify each user only sees their own orders
4. Try to access other user's files (should fail)

## 🐛 Troubleshooting

### "User not authenticated" error
- Check if user is logged in
- Verify session is active
- Check browser console for errors

### File upload fails
- Check file size (max 50MB)
- Verify file type is allowed
- Check storage bucket policies in Supabase

### Orders not appearing
- Verify RLS policies are set correctly
- Check user_id matches authenticated user
- Look for errors in browser console

### CORS errors
- Don't open HTML files directly (file://)
- Use a local server
- Check Supabase project settings

## 📚 Additional Resources

- [Supabase Documentation](https://supabase.com/docs)
- [Supabase Auth Guide](https://supabase.com/docs/guides/auth)
- [Supabase Storage Guide](https://supabase.com/docs/guides/storage)
- [Row Level Security](https://supabase.com/docs/guides/auth/row-level-security)

## 🚢 Deployment

### Deploy to Netlify/Vercel

1. Push code to GitHub
2. Connect repository to Netlify/Vercel
3. Add environment variables in dashboard
4. Deploy!

### Environment Variables for Production

```
SUPABASE_URL=your_production_url
SUPABASE_ANON_KEY=your_production_anon_key
```

## 📞 Support

For issues or questions:
1. Check the troubleshooting section
2. Review Supabase documentation
3. Check browser console for errors
4. Verify all setup steps were completed

## 🔒 Security Checklist

- [ ] `.env` file is in `.gitignore`
- [ ] Service role key is never exposed in client code
- [ ] RLS policies are enabled on all tables
- [ ] Storage bucket policies are configured
- [ ] Email confirmation is enabled (optional)
- [ ] Password requirements are enforced
- [ ] HTTPS is used in production

## 📄 License

MIT License - feel free to use this code for your projects!

---

**Built with ❤️ using Supabase**
