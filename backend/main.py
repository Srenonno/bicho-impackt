from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from sqlalchemy.orm import Session
from typing import List
from pydantic import BaseModel

from database import get_db, Category, Product, init_db

# Initialize database
init_db()

app = FastAPI(title="PARAGON Ecommerce API")

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Pydantic models for API responses
class CategoryResponse(BaseModel):
    id: int
    name: str
    description: str
    
    class Config:
        from_attributes = True


class ProductResponse(BaseModel):
    id: int
    name: str
    description: str
    price: float
    image_url: str
    category_id: int
    featured: int
    
    class Config:
        from_attributes = True


class ProductDetailResponse(ProductResponse):
    category: CategoryResponse
    
    class Config:
        from_attributes = True


# API Endpoints
@app.get("/")
def read_root():
    return {"message": "Welcome to PARAGON API"}


@app.get("/api/categories", response_model=List[CategoryResponse])
def get_categories(db: Session = Depends(get_db)):
    categories = db.query(Category).all()
    return categories


@app.get("/api/products", response_model=List[ProductResponse])
def get_products(
    category: str = None,
    featured: bool = None,
    db: Session = Depends(get_db)
):
    query = db.query(Product)
    
    if category:
        cat = db.query(Category).filter(Category.name == category).first()
        if cat:
            query = query.filter(Product.category_id == cat.id)
    
    if featured is not None:
        query = query.filter(Product.featured == (1 if featured else 0))
    
    products = query.all()
    return products


@app.get("/api/products/{product_id}", response_model=ProductDetailResponse)
def get_product_detail(product_id: int, db: Session = Depends(get_db)):
    product = db.query(Product).filter(Product.id == product_id).first()
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    return product


@app.get("/api/categories/{category_id}/products", response_model=List[ProductResponse])
def get_products_by_category_id(category_id: int, db: Session = Depends(get_db)):
    products = db.query(Product).filter(Product.category_id == category_id).all()
    return products


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)

