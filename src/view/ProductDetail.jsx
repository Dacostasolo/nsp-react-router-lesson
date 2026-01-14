export function ProductDetails() {
    // TODO: Fetch product details based on ID from URL parameter
    const product = {
        id: '1',
        title: 'Example Product',
        description: 'This is a detailed description of the example product. It highlights various features and benefits.',
        image: 'https://via.placeholder.com/400', // Placeholder image
        price: '99.99'
    };

    return (
        <div className="container mx-auto p-4">
            <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-md overflow-hidden md:flex">
                <div className="md:shrink-0">
                    <img className="h-full w-full object-cover md:w-96" src={product.image} alt={product.title} />
                </div>
                <div className="p-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-4">{product.title}</h1>
                    <p className="text-gray-700 text-lg mb-6">{product.description}</p>
                    <div className="flex items-center justify-between">
                        <span className="text-2xl font-semibold text-gray-800">${product.price}</span>
                        <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
                            Add to Cart
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

