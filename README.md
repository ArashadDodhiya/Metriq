# Biohacking Affiliate Content Platform

A full-stack Next.js application for managing and publishing biohacking content with affiliate links. Built with Next.js 14+ (App Router), MongoDB, and TailwindCSS.

## Features

- **Content Management**: Create and manage posts (reviews, comparisons, guides, lists)
- **Product Management**: Manage products with specifications and affiliate links
- **Admin Dashboard**: Full CRUD interface for posts and products
- **JWT Authentication**: Secure admin authentication with HttpOnly cookies
- **Markdown Support**: Rich content editing with markdown support
- **Dynamic Routing**: SEO-friendly URLs with slug-based routing
- **Category Filtering**: Browse content by category
- **Affiliate Integration**: Embed product blocks and affiliate links in content

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT with bcrypt
- **Styling**: TailwindCSS 4
- **Validation**: Zod
- **Markdown**: react-markdown with remark-gfm

## Getting Started

### Prerequisites

- Node.js 18+ 
- MongoDB (local or MongoDB Atlas)

### Installation

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Set up environment variables**:
   
   Create a `.env.local` file in the root directory:
   ```env
   MONGODB_URI=mongodb://localhost:27017/biohacking_site
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   ALLOW_REGISTRATION=false
   NODE_ENV=development
   ```
   
   See `ENV_SETUP.md` for detailed instructions.

3. **Run the development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## Project Structure

```
/app
  /api              # API routes
    /auth           # Authentication endpoints
    /posts          # Post CRUD operations
    /products       # Product CRUD operations
  /dashboard        # Admin dashboard pages
    /posts          # Post management
    /products       # Product management
  /post/[slug]      # Public post view
  /category/[name]  # Category filtered posts
  /login            # Admin login page
  page.tsx          # Homepage

/components         # Reusable UI components
/lib                # Utilities (auth, db, helpers, validators)
/models             # Mongoose models
/middleware.ts      # Route protection middleware
```

## Usage

### Creating Your First Admin User

1. Set `ALLOW_REGISTRATION=true` in `.env.local`
2. Restart the server
3. Make a POST request to `/api/auth/register`:
   ```json
   {
     "name": "Admin User",
     "email": "admin@example.com",
     "password": "securepassword",
     "role": "admin"
   }
   ```
4. Set `ALLOW_REGISTRATION=false` again for security

### Creating Posts

1. Log in at `/login`
2. Navigate to Dashboard → Posts → New Post
3. Fill in the form:
   - Title (slug auto-generated)
   - Summary
   - Category (reviews, comparisons, guides, lists)
   - Cover image URL
   - Content (Markdown supported)
   - Associated products

### Embedding Products and Affiliate Links

In your post content, use special syntax:

- **Product Block**: `[product:product-id]` - Embeds a full product card
- **Affiliate Link**: `[affiliate:https://example.com:Buy Now]` - Creates an affiliate button

Example:
```markdown
Check out this amazing product:

[product:507f1f77bcf86cd799439011]

Or buy directly:

[affiliate:https://amazon.com/product:Buy on Amazon]
```

### Managing Products

1. Navigate to Dashboard → Products
2. Add product details:
   - Name and brand
   - Specifications (key-value pairs)
   - Affiliate links (network name + URL)

## API Endpoints

### Authentication
- `POST /api/auth/login` - Admin login
- `POST /api/auth/register` - Register new user (if enabled)
- `POST /api/auth/logout` - Logout
- `GET /api/auth/me` - Get current user

### Posts
- `GET /api/posts` - List all posts (with pagination)
- `POST /api/posts` - Create new post (auth required)
- `GET /api/posts/[id]` - Get single post
- `PUT /api/posts/[id]` - Update post (auth required)
- `DELETE /api/posts/[id]` - Delete post (auth required)
- `GET /api/posts/slug/[slug]` - Get post by slug

### Products
- `GET /api/products` - List all products
- `POST /api/products` - Create product (auth required)
- `GET /api/products/[id]` - Get single product
- `PUT /api/products/[id]` - Update product (auth required)
- `DELETE /api/products/[id]` - Delete product (auth required)

## Development

### Building for Production

```bash
npm run build
npm start
```

### Environment Variables

See `ENV_SETUP.md` for complete environment variable documentation.

## Security Notes

- JWT tokens are stored in HttpOnly cookies
- Passwords are hashed with bcrypt
- Admin routes are protected by middleware
- Registration endpoint can be disabled via environment variable
- Always use strong JWT_SECRET in production

## License

This project is open source and available for use.
