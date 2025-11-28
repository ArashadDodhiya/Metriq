# Environment Variables Setup

Create a `.env.local` file in the root directory with the following variables:

```env
# MongoDB Connection
MONGODB_URI=mongodb://localhost:27017/biohacking_site
# Or use MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/biohacking_site?retryWrites=true&w=majority

# JWT Secret (generate a strong random string for production)
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production

# Allow Registration (set to 'true' to enable registration endpoint)
ALLOW_REGISTRATION=false

# Node Environment
NODE_ENV=development
```

## Setup Instructions

1. Copy the variables above into a new `.env.local` file
2. Replace `MONGODB_URI` with your MongoDB connection string
3. Generate a strong random string for `JWT_SECRET` (you can use: `openssl rand -base64 32`)
4. Set `ALLOW_REGISTRATION=true` only if you want to enable the registration endpoint
5. Restart your development server after creating the file

