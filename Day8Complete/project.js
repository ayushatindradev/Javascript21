let product = {
   name: "iPhone 15",
   price: 120000,
   discount: 15,
   getFinalPrice() {
       return this.price - (this.price * this.discount / 100);
   }
};
console.log("Final Price:", product.getFinalPrice());