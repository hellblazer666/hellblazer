exports.Cart = function() {
    this.items = [];

    this.addItem = function(product) {
        this.items.push(product);
    };

    this.removeItem = function(productId) {
        this.items = this.items.filter(item => item.id !== productId);
    };

    this.getItems = function() {
        return this.items;
    };

    this.clearCart = function() {
        this.items = [];
    };
};