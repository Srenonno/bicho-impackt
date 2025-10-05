# PARAGON - Ecommerce Website

**Handcrafted Candle Bouquets & Gourmet Treats for Unforgettable Gifting**

A luxury ecommerce website showcasing handcrafted candle bouquets paired with gourmet treats. Built with FastAPI backend and modern vanilla JavaScript frontend.

---

## 🌟 Features

- **Elegant Dark Forest Green & Gold Design** - Luxury brand aesthetic
- **4 Product Categories:**
  - 🕯️ Candle Bouquets
  - 🎁 Edible Gift Boxes
  - 💆 Self-Care Kits
  - 💝 Personalized Gifts
- **Responsive Design** - Works beautifully on all devices
- **Product Filtering** - Filter by category
- **Product Detail Modal** - View detailed product information
- **Featured Products Section** - Highlight your best products
- **Smooth Animations** - Modern UI/UX with hover effects
- **RESTful API** - FastAPI backend with SQLite database

---

## 🚀 Quick Start

### Prerequisites

- Python 3.8 or higher
- pip (Python package manager)

### Installation & Setup

1. **Clone or navigate to the project directory:**
   ```bash
   cd /mnt/c/Users/karim/bicho-impact
   ```

2. **Install Python dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

3. **Initialize and seed the database:**
   ```bash
   cd backend
   python seed_data.py
   cd ..
   ```

4. **Start the FastAPI backend server:**
   ```bash
   cd backend
   python main.py
   ```
   
   The API will be running at: `http://localhost:8000`
   
   API Documentation available at: `http://localhost:8000/docs`

5. **Open the frontend (in a new terminal or browser):**
   
   Option 1 - Using Python's built-in server:
   ```bash
   cd frontend
   python -m http.server 3000
   ```
   Then open: `http://localhost:3000`
   
   Option 2 - Open directly in browser:
   Simply open `frontend/index.html` in your web browser

---

## 📁 Project Structure

```
bicho-impact/
├── backend/
│   ├── main.py              # FastAPI application
│   ├── database.py          # Database models and configuration
│   └── seed_data.py         # Database seeding script
├── frontend/
│   ├── index.html           # Main HTML file
│   ├── styles.css           # Styling with dark green + gold theme
│   └── app.js               # JavaScript for API integration
├── requirements.txt         # Python dependencies
├── paragon.db              # SQLite database (created after seeding)
└── README.md               # This file
```

---

## 🎨 Design System

### Color Palette
- **Dark Forest Green**: `#1a3d2e` (Primary background)
- **Gold**: `#DAA520` (Accents, CTA buttons, text highlights)
- **Cream**: `#FFF8E7` (Light text alternatives)
- **White**: `#FFFFFF` (Primary text)

### Typography
- **Headings**: Playfair Display (Serif)
- **Elegant Text**: Cormorant Garamond (Serif)
- **Body Text**: Montserrat (Sans-serif)

---

## 🔌 API Endpoints

### Categories
- `GET /api/categories` - Get all categories

### Products
- `GET /api/products` - Get all products
- `GET /api/products?category={name}` - Filter products by category
- `GET /api/products?featured=true` - Get featured products only
- `GET /api/products/{id}` - Get product details by ID
- `GET /api/categories/{id}/products` - Get products by category ID

---

## 📦 Sample Data

The database comes pre-seeded with:
- **4 Categories** with detailed descriptions
- **23 Products** across all categories with:
  - High-quality images from Unsplash
  - Detailed descriptions
  - Realistic pricing
  - Featured product tags

---

## 🛠️ Technology Stack

### Backend
- **FastAPI** - Modern Python web framework
- **SQLAlchemy** - SQL toolkit and ORM
- **SQLite** - Lightweight database
- **Uvicorn** - ASGI server
- **Pydantic** - Data validation

### Frontend
- **HTML5** - Semantic markup
- **CSS3** - Custom styling with animations
- **Vanilla JavaScript** - No frameworks, pure JS
- **Google Fonts** - Playfair Display, Cormorant Garamond, Montserrat

---

## 🎯 Future Enhancements

- Shopping cart functionality
- User authentication
- Order management
- Payment integration
- Product reviews and ratings
- Wishlist feature
- Email notifications
- Admin dashboard
- Search functionality

---

## 📝 Notes

- Images are sourced from Unsplash (free stock photos)
- Database is SQLite for easy local development
- No authentication required for this demo version
- CORS is enabled for local development

---

## 🤝 Support

For issues or questions:
- Check the API documentation at `http://localhost:8000/docs`
- Ensure both backend and frontend servers are running
- Verify Python dependencies are installed correctly

---

## 📄 License

This project is for demonstration purposes.

---

**Built with ❤️ for PARAGON - Where Elegance Meets Craftsmanship**

