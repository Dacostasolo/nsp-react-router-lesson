import { useState, useEffect } from 'react';
import { ProductCard } from '../components/ProductCard';

// Mock data, assuming this might come from an API
const productsData = [
    { id: 1, title: 'Classic Tee', decription: 'A comfortable cotton tee.', image: 'https://via.placeholder.com/150/FF0000/FFFFFF?text=Tee', price: 20 },
    { id: 2, title: 'Denim Jeans', decription: 'Stylish and durable jeans.', image: 'https://via.placeholder.com/150/0000FF/FFFFFF?text=Jeans', price: 50 },
    { id: 3, title: 'Running Shoes', decription: 'Lightweight and responsive.', image: 'https://via.placeholder.com/150/00FF00/FFFFFF?text=Shoes', price: 80 },
    { id: 4, title: 'Leather Jacket', decription: 'A timeless leather jacket.', image: 'https://via.placeholder.com/150/000000/FFFFFF?text=Jacket', price: 150 },
    { id: 5, title: 'Sunglasses', decription: 'Protect your eyes in style.', image: 'https://via.placeholder.com/150/FFFF00/000000?text=Sunnies', price: 30 },
];

export function ProductsListing() {
    const [products, setProducts] = useState(productsData);
    const [searchTerm, setSearchTerm] = useState('');

    // TODO: Implement search using URL search params from react-router
    useEffect(() => {
        const filteredProducts = productsData.filter(product =>
            product.title.toLowerCase().includes(searchTerm.toLowerCase())
        );
        setProducts(filteredProducts);
    }, [searchTerm]);

    const handleSearchChange = (event) => {
        setSearchTerm(event.target.value);
    };

    return (
        <div className="container mx-auto p-4">
            <div className="mb-8">
                <input
                    type="text"
                    placeholder="Search for products..."
                    value={searchTerm}
                    onChange={handleSearchChange}
                    className="w-full p-3 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {products.length > 0 ? (
                    products.map(product => (
                        <ProductCard key={product.id} product={product} />
                    ))
                ) : (
                    <p className="col-span-full text-center text-gray-500">No products found.</p>
                )}
            </div>
        </div>
    );
}
