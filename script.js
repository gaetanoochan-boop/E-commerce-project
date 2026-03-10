

document.addEventListener('DOMContentLoaded', function() {
    let cartCount = 0;
    const cartSpan = document.querySelector('.cart-icon span');
    const addButtons = document.querySelectorAll('.add-btn');
    addButtons.forEach(button => {
        button.addEventListener('click', function() {
            
            const card = this.closest('.card');
            const productName = card.querySelector('h3').textContent;
            const price = card.getAttribute('data-price');
            
            
            cartCount++;
            cartSpan.textContent = cartCount;
            
            // Add animation to cart icon
            const cartIcon = document.querySelector('.cart-icon');
            cartIcon.style.transform = 'scale(1.1)';
            setTimeout(() => {
                cartIcon.style.transform = 'scale(1)';
            }, 300);
            
            // Change button text temporarily
            const originalText = this.innerHTML;
            this.innerHTML = '<i class="fas fa-check"></i> Added!';
            this.style.background = 'linear-gradient(135deg, #38b000 0%, #2d9500 100%)';
            
            // Reset button after 1.5 seconds
            setTimeout(() => {
                this.innerHTML = originalText;
                this.style.background = '';
            }, 1500);
            
            // Show notification (in a real app, you'd add to cart object)
            console.log(`Added to cart: ${productName} - $${price}`);
        });
    });
    
    // Cart icon click event
    const cartIcon = document.querySelector('.cart-icon');
    cartIcon.addEventListener('click', function() {
        if (cartCount === 0) {
            alert('Your cart is empty! Add some products.');
        } else {
            alert(`You have ${cartCount} item${cartCount > 1 ? 's' : ''} in your cart.`);
        }
    });
});