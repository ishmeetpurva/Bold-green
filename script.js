// Hero image slider
const heroImages = [
    'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&h=600&fit=crop',
    'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1200&h=600&fit=crop',
    'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=1200&h=600&fit=crop'
];

let currentImageIndex = 0;

function changeHeroImage(direction) {
    currentImageIndex += direction;
    if (currentImageIndex >= heroImages.length) {
        currentImageIndex = 0;
    } else if (currentImageIndex < 0) {
        currentImageIndex = heroImages.length - 1;
    }
    
    const hero = document.getElementById('hero');
    hero.style.background = `linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url('${heroImages[currentImageIndex]}') center/cover`;
}

// Auto-advance hero images
setInterval(() => {
    changeHeroImage(1);
}, 5000);

// Add to cart functionality
function addToCart(productName) {
    alert(`Added "${productName}" to cart!`);
    
    // Update cart count
    const cartCount = document.querySelector('.cart-count');
    const currentCount = parseInt(cartCount.textContent);
}