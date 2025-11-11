exports.formatProductData = function(product) {
    return {
        id: product.id,
        name: product.name,
        price: product.price,
        description: product.description,
        imageUrl: product.imageUrl
    };
};

exports.calculateDiscountedPrice = function(price, discount) {
    if (discount < 0 || discount > 100) {
        throw new Error('Invalid discount value');
    }
    return price - (price * (discount / 100));
};