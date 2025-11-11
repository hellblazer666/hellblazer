exports.getProductDetails = function (req, res) {
    // Logic to handle requests for product details
    var productId = req.params.id;
    // Fetch product details using the productId
    // For now, we'll return a mock response
    res.render('product', { productId: productId });
};