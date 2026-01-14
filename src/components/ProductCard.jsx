export function ProductCard({product: {id, title, decription, image}}) {
    return (
        // TODO: Implement routing to product details page with product.id
        <div className="border rounded-lg shadow-md p-4 cursor-pointer hover:shadow-lg transition-shadow duration-200">
            <div className="w-full h-48 overflow-hidden rounded-md mb-4">
                <img src={image} alt={title} className="w-full h-full object-cover" />
            </div>
            <div className="text-center">
                <h3 className="text-xl font-semibold mb-2">{title}</h3>
                <p className="text-gray-600 text-sm">{decription}</p>
            </div>
        </div>
    );
}

