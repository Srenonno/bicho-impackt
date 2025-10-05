from database import SessionLocal, Category, Product, init_db

def seed_database():
    init_db()
    db = SessionLocal()
    
    # Check if already seeded
    if db.query(Category).count() > 0:
        print("Database already seeded!")
        db.close()
        return
    
    # Create categories
    categories_data = [
        {
            "name": "Candle Bouquets",
            "description": "Artisanal arrangements of scented candles in elegant vases and decorative holders"
        },
        {
            "name": "Edible Gift Boxes",
            "description": "Curated selections of gourmet chocolates, cookies, dried fruits, and artisanal treats"
        },
        {
            "name": "Self-Care Kits",
            "description": "Luxurious wellness collections featuring candles, bath salts, and premium skincare"
        },
        {
            "name": "Personalized Gifts",
            "description": "Bespoke gifts with custom notes, engraved items, and photo candles"
        }
    ]
    
    categories = []
    for cat_data in categories_data:
        category = Category(**cat_data)
        db.add(category)
        categories.append(category)
    
    db.commit()
    
    # Refresh to get IDs
    for cat in categories:
        db.refresh(cat)
    
    # Create products with locally stored images
    products_data = [
        # Candle Bouquets
        {
            "name": "Golden Glow Bouquet",
            "description": "A stunning arrangement of 7 premium vanilla and honey scented candles in a gilded ceramic vase. Perfect for creating a warm, inviting atmosphere.",
            "price": 89.99,
            "image_url": "http://localhost:3000/images/products/golden-glow-bouquet.jpg",
            "category_id": categories[0].id,
            "featured": 1
        },
        {
            "name": "Lavender Dreams Collection",
            "description": "Five hand-poured lavender candles artfully arranged in a rustic wooden holder. Promotes relaxation and tranquility.",
            "price": 74.99,
            "image_url": "http://localhost:3000/images/products/lavender-dreams.jpg",
            "category_id": categories[0].id,
            "featured": 0
        },
        {
            "name": "Rose Garden Elegance",
            "description": "Delicate rose-scented candles paired with dried flowers in a vintage glass vase. A romantic centerpiece for any occasion.",
            "price": 94.99,
            "image_url": "http://localhost:3000/images/products/rose-garden-elegance.jpg",
            "category_id": categories[0].id,
            "featured": 1
        },
        {
            "name": "Eucalyptus Zen Bundle",
            "description": "Six eucalyptus and mint candles arranged with fresh greenery in a modern concrete vessel. Invigorating and refreshing.",
            "price": 79.99,
            "image_url": "http://localhost:3000/images/products/eucalyptus-zen.jpg",
            "category_id": categories[0].id,
            "featured": 0
        },
        {
            "name": "Citrus Sunrise Arrangement",
            "description": "Bright citrus-scented candles with orange and lemon accents in a hand-painted ceramic bowl. Energizing and uplifting.",
            "price": 69.99,
            "image_url": "http://localhost:3000/images/products/citrus-sunrise.jpg",
            "category_id": categories[0].id,
            "featured": 0
        },
        {
            "name": "Winter Spice Bouquet",
            "description": "Warm cinnamon and clove candles nestled in pine branches within an elegant glass container. Perfect for cozy evenings.",
            "price": 84.99,
            "image_url": "http://localhost:3000/images/products/winter-spice.jpg",
            "category_id": categories[0].id,
            "featured": 0
        },
        
        # Edible Gift Boxes
        {
            "name": "Chocolate Indulgence Box",
            "description": "Premium assortment of Belgian dark and milk chocolates, handcrafted truffles, and chocolate-covered nuts in a luxury gift box.",
            "price": 64.99,
            "image_url": "http://localhost:3000/images/products/chocolate-indulgence.jpg",
            "category_id": categories[1].id,
            "featured": 1
        },
        {
            "name": "Artisan Cookie Collection",
            "description": "Twelve varieties of gourmet cookies including French macarons, Italian biscotti, and buttery shortbread in an elegant tin.",
            "price": 49.99,
            "image_url": "http://localhost:3000/images/products/artisan-cookies.jpg",
            "category_id": categories[1].id,
            "featured": 0
        },
        {
            "name": "Gourmet Fruit & Nut Basket",
            "description": "Premium dried fruits, roasted almonds, cashews, and honey-glazed walnuts presented in a woven basket with ribbon.",
            "price": 54.99,
            "image_url": "http://localhost:3000/images/products/fruit-nut-basket.jpg",
            "category_id": categories[1].id,
            "featured": 0
        },
        {
            "name": "Sweet & Savory Delights",
            "description": "Curated selection of artisanal jams, honey, crackers, and cheese alongside chocolate truffles and caramels.",
            "price": 79.99,
            "image_url": "http://localhost:3000/images/products/sweet-savory.jpg",
            "category_id": categories[1].id,
            "featured": 1
        },
        {
            "name": "Mini Cake Tower",
            "description": "Three tiers of exquisite mini cakes featuring vanilla bean, chocolate ganache, and lemon drizzle. Serves 6-8.",
            "price": 89.99,
            "image_url": "http://localhost:3000/images/products/mini-cake-tower.jpg",
            "category_id": categories[1].id,
            "featured": 0
        },
        {
            "name": "Tea Time Treasures",
            "description": "Assorted biscuits, scones, clotted cream, preserves, and premium tea blends in a vintage-inspired gift box.",
            "price": 59.99,
            "image_url": "http://localhost:3000/images/products/tea-time-treasures.jpg",
            "category_id": categories[1].id,
            "featured": 0
        },
            
        # Self-Care Kits
        {
            "name": "Spa Serenity Collection",
            "description": "Luxury spa set with aromatherapy candles, Himalayan bath salts, essential oils, and organic face mask. Complete relaxation.",
            "price": 99.99,
            "image_url": "http://localhost:3000/images/products/spa-serenity.jpg",
            "category_id": categories[2].id,
            "featured": 1
        },
        {
            "name": "Lavender Bliss Kit",
            "description": "Calming lavender candle, bath bombs, body butter, and silk sleep mask. Your ticket to peaceful nights.",
            "price": 74.99,
            "image_url": "http://localhost:3000/images/products/lavender-bliss.jpg",
            "category_id": categories[2].id,
            "featured": 0
        },
        {
            "name": "Rose Renewal Set",
            "description": "Rose-infused candle, petal bath soak, moisturizing cream, and facial serum. Nourish your skin and soul.",
            "price": 109.99,
            "image_url": "http://localhost:3000/images/products/rose-renewal.jpg",
            "category_id": categories[2].id,
            "featured": 1
        },
        {
            "name": "Men's Grooming Essentials",
            "description": "Cedarwood candle, charcoal face wash, beard oil, and premium shaving cream. Sophisticated self-care for gentlemen.",
            "price": 84.99,
            "image_url": "http://localhost:3000/images/products/mens-grooming.jpg",
            "category_id": categories[2].id,
            "featured": 0
        },
        {
            "name": "Zen Meditation Bundle",
            "description": "Sandalwood candle, meditation cushion, incense sticks, and mindfulness journal. Find your inner peace.",
            "price": 79.99,
            "image_url": "http://localhost:3000/images/products/zen-meditation.jpg",
            "category_id": categories[2].id,
            "featured": 0
        },
        
        # Personalized Gifts
        {
            "name": "Custom Photo Candle",
            "description": "Personalized soy candle with your photo printed on premium wax. Choose your scent and add a heartfelt message.",
            "price": 44.99,
            "image_url": "http://localhost:3000/images/products/custom-photo-candle.jpg",
            "category_id": categories[3].id,
            "featured": 1
        },
        {
            "name": "Engraved Memory Box",
            "description": "Beautiful wooden keepsake box with custom engraving, paired with a scented candle and handwritten card.",
            "price": 69.99,
            "image_url": "http://localhost:3000/images/products/engraved-memory-box.jpg",
            "category_id": categories[3].id,
            "featured": 0
        },
        {
            "name": "Monogrammed Luxury Set",
            "description": "Personalized candle holder with initials, premium candle, and embroidered silk pouch. Elegance personified.",
            "price": 94.99,
            "image_url": "http://localhost:3000/images/products/monogrammed-luxury.jpg",
            "category_id": categories[3].id,
            "featured": 1
        },
        {
            "name": "Custom Message Candle Gift",
            "description": "Hand-poured candle with your custom message beautifully displayed on the label. Perfect for special occasions.",
            "price": 39.99,
            "image_url": "http://localhost:3000/images/products/custom-message-candle.jpg",
            "category_id": categories[3].id,
            "featured": 0
        },
        {
            "name": "Anniversary Gift Collection",
            "description": "Personalized candle set with names and date, premium chocolates, and custom card in an elegant presentation box.",
            "price": 119.99,
            "image_url": "http://localhost:3000/images/products/anniversary-collection.jpg",
            "category_id": categories[3].id,
            "featured": 0
        }
    ]
    
    for product_data in products_data:
        product = Product(**product_data)
        db.add(product)
    
    db.commit()
    db.close()
    print("Database seeded successfully with categories and products!")

if __name__ == "__main__":
    seed_database()

