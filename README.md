# Capstone Project - Fullstack Online Store

A complete fullstack web application built with Next.js, NestJS, and PostgreSQL as a final Capstone project.

## 🚀 Features

- **Authentication**: User registration, login, JWT-based authentication with role-based access control
- **Product Management**: Full CRUD operations for products with categories
- **Order System**: Complete order management with order items
- **Responsive Design**: Mobile-first design using Tailwind CSS
- **API Documentation**: Comprehensive Swagger/OpenAPI documentation
- **Type Safety**: Full TypeScript implementation
- **Database**: PostgreSQL with Prisma ORM
- **Security**: Password hashing, JWT tokens, input validation

## 🛠 Tech Stack

### Frontend
- **Next.js 14+** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **React Hook Form** for form handling
- **Axios** for API requests

### Backend
- **NestJS 10+** as the framework
- **TypeScript** for type safety
- **Prisma ORM** for database operations
- **PostgreSQL** as the database
- **JWT** for authentication
- **Swagger** for API documentation
- **bcryptjs** for password hashing

### Deployment
- **Vercel** for frontend hosting
- **Render/Railway** for backend hosting
- **Cloud PostgreSQL** for database

## 📁 Project Structure

```
capstone-project/
├── frontend/                 # Next.js application
│   ├── src/
│   │   ├── app/            # App Router pages
│   │   │   ├── (auth)/    # Authentication pages
│   │   │   └── (protected)/ # Protected pages
│   │   ├── components/      # Reusable components
│   │   ├── lib/            # Utilities and API client
│   │   └── types/          # TypeScript types
│   ├── public/              # Static assets
│   └── package.json
├── backend/                  # NestJS application
│   ├── src/
│   │   ├── auth/           # Authentication module
│   │   ├── users/          # Users module
│   │   ├── products/       # Products module
│   │   ├── categories/     # Categories module
│   │   ├── orders/         # Orders module
│   │   └── prisma/         # Prisma service
│   ├── prisma/
│   │   ├── schema.prisma   # Database schema
│   │   └── seed.ts         # Seed script
│   └── package.json
└── README.md
```

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- PostgreSQL database
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd capstone-project
   ```

2. **Install dependencies**
   ```bash
   # Frontend
   cd frontend
   npm install
   
   # Backend
   cd ../backend
   npm install
   ```

3. **Environment Setup**
   
   **Backend (.env)**
   ```env
   DATABASE_URL="postgresql://username:password@localhost:5432/capstone_db"
   JWT_SECRET="your-super-secret-jwt-key-at-least-32-characters-long"
   JWT_EXPIRES_IN="7d"
   PORT=3001
   CORS_ORIGIN="http://localhost:3000"
   ```
   
   **Frontend (.env.local)**
   ```env
   NEXT_PUBLIC_API_URL="http://localhost:3001"
   ```

4. **Database Setup**
   ```bash
   cd backend
   
   # Generate Prisma client
   npm run db:generate
   
   # Run migrations
   npm run db:migrate
   
   # Seed database with sample data
   npm run db:seed
   ```

5. **Start the applications**
   
   **Backend**
   ```bash
   cd backend
   npm run start:dev
   # API available at http://localhost:3001
   # API docs at http://localhost:3001/api/docs
   ```
   
   **Frontend**
   ```bash
   cd frontend
   npm run dev
   # App available at http://localhost:3000
   ```

## 📚 API Documentation

Once the backend is running, visit `http://localhost:3001/api/docs` to explore the complete API documentation with Swagger UI.

### Main Endpoints

#### Authentication
- `POST /auth/register` - Register new user
- `POST /auth/login` - User login
- `GET /auth/profile` - Get user profile (protected)

#### Products
- `GET /products` - Get all products with pagination and search
- `POST /products` - Create new product (admin only)
- `GET /products/:id` - Get product by ID
- `PATCH /products/:id` - Update product (admin only)
- `DELETE /products/:id` - Delete product (admin only)

#### Categories
- `GET /categories` - Get all categories
- `POST /categories` - Create new category (admin only)
- `GET /categories/:id` - Get category by ID
- `PATCH /categories/:id` - Update category (admin only)
- `DELETE /categories/:id` - Delete category (admin only)

#### Orders
- `GET /orders` - Get user orders (with pagination)
- `POST /orders` - Create new order
- `GET /orders/:id` - Get order by ID
- `PATCH /orders/:id` - Update order status (admin only)
- `DELETE /orders/:id` - Delete order (admin only)

## 🎯 Default Users

The seed script creates these default users:

- **Admin**: `admin@example.com` / `admin123`
- **User**: `user@example.com` / `user123`

## 🏗 Database Schema

The application uses the following main entities:

- **Users**: Authentication and role management
- **Categories**: Product categorization
- **Products**: Main product catalog
- **Orders**: Customer orders
- **OrderItems**: Individual items within orders

### Relationships

- Users 1:N Orders
- Categories 1:N Products  
- Orders 1:N OrderItems
- Products 1:N OrderItems

## 🔒 Security Features

- **Password Hashing**: All passwords are hashed using bcryptjs
- **JWT Authentication**: Secure token-based authentication
- **Role-Based Access**: Different permissions for USER and ADMIN roles
- **Input Validation**: Comprehensive validation using class-validator
- **CORS Protection**: Configured for specific origins
- **SQL Injection Prevention**: Prisma ORM provides parameterized queries

## 📱 Responsive Design

The application is fully responsive and works on:
- 📱 Mobile devices (375px+)
- 💻 Tablets and desktops
- 🖥️ Large screens

## 🧪 Testing

```bash
# Backend tests
cd backend
npm run test

# Frontend tests (when implemented)
cd frontend
npm run test
```

## 🚀 Deployment

### Frontend (Vercel)
1. Connect your GitHub repository to Vercel
2. Set `NEXT_PUBLIC_API_URL` environment variable
3. Deploy automatically on push to main branch

### Backend (Render/Railway)
1. Connect your GitHub repository
2. Set environment variables:
   - `DATABASE_URL`
   - `JWT_SECRET`
   - `JWT_EXPIRES_IN`
   - `CORS_ORIGIN`
3. Deploy automatically on push to main branch

### Database (Railway/Supabase)
1. Create a new PostgreSQL database
2. Get the connection string
3. Update `DATABASE_URL` in backend environment

## 🤝 AI Tools Used

This project was developed with assistance from AI tools:
- **ChatGPT/Claude**: Code generation and debugging
- **GitHub Copilot**: Code completion and suggestions
- **AI-assisted development**: Used as a junior developer assistant

All generated code was reviewed, understood, and adapted to meet project requirements.

## 📋 Development Checklist

Before submitting the project, ensure:

### Functionality
- [ ] User registration works
- [ ] User login works
- [ ] Logout works
- [ ] Protected routes redirect unauthenticated users
- [ ] Product CRUD operations work
- [ ] Pagination works
- [ ] Search/filter works
- [ ] Order creation works

### Technical
- [ ] No TypeScript errors
- [ ] No ESLint errors
- [ ] Prisma migrations applied
- [ ] Seed script works
- [ ] Environment variables configured
- [ ] API documentation accessible

### Deployment
- [ ] Frontend deployed on Vercel
- [ ] Backend deployed on Render/Railway
- [ ] Database deployed on cloud
- [ ] Environment variables set in deployment
- [ ] Application accessible via public URL

## 🎓 Learning Outcomes

This project demonstrates proficiency in:

- **Fullstack Development**: End-to-end application development
- **Modern Frameworks**: Next.js App Router, NestJS architecture
- **Database Design**: Relational database with proper relationships
- **Authentication**: JWT-based auth with role management
- **API Design**: RESTful APIs with proper documentation
- **Security**: Best practices for web application security
- **DevOps**: Deployment and environment management
- **TypeScript**: Strong typing throughout the application

## 📞 Support

For questions or issues:
1. Check the API documentation at `/api/docs`
2. Review the error logs in browser console
3. Verify environment variables are correctly set
4. Ensure database migrations are applied

## 📄 License

This project is licensed under the MIT License.
