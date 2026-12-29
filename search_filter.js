// ========== ULTIMATE SEARCH SYSTEM - GUARANTEED TO WORK ==========

let allProducts = [];
let dropdownElement = null;
let inputTimeout = null;

// ========== LOAD PRODUCTS FROM SUPABASE ==========
async function loadProducts() {
    console.log('📦 Loading products from database...');
    
    try {
        const { data, error } = await supabase
            .from('products')
            .select('*')
            .order('id', { ascending: true });
        
        if (error) throw error;
        
        allProducts = data;
        console.log('✅ Products loaded from Supabase:', allProducts.length);
        initSearch();
        
    } catch (error) {
        console.error('❌ Failed to load products from Supabase:', error);
        // Fallback to empty array or try legacy JSON if needed (optional)
        allProducts = [];
    }
}

// ========== INITIALIZE SEARCH ==========
function initSearch() {
    const searchInput = document.getElementById('search_products');
    if (!searchInput) {
        setTimeout(initSearch, 100);
        return;
    }
    
    console.log('✅ Initializing search...');
    
    // Create dropdown with ABSOLUTE positioning
    createDropdown();
    
    // Input event with debounce for better performance
    searchInput.addEventListener('input', function() {
        clearTimeout(inputTimeout);
        const value = this.value.trim();
        console.log('🔍 Input value:', value);
        
        inputTimeout = setTimeout(() => {
            if (value.length >= 1) {
                showSuggestions(value);
            } else {
                hideDropdown();
            }
        }, 150); // 150ms debounce
    });
    
    // Also listen to category changes
    const categorySelect = document.getElementById('category');
    if (categorySelect) {
        categorySelect.addEventListener('change', function() {
            const searchValue = searchInput.value.trim();
            if (searchValue.length >= 1) {
                showSuggestions(searchValue);
            }
        });
    }
    
    // Focus event
    searchInput.addEventListener('focus', function() {
        if (this.value.trim().length >= 1) {
            showSuggestions(this.value.trim());
        }
    });
    
    // Form submit
    const form = searchInput.closest('form');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            const value = searchInput.value.trim();
            if (value) {
                performSearch(value);
                hideDropdown();
            }
        });
    }
    
    // Click outside to close (only add once)
    if (!window.searchClickHandlerAdded) {
        document.addEventListener('click', function(e) {
            const searchInput = document.getElementById('search_products');
            if (!searchInput || !dropdownElement) return;
            
            const isClickInsideSearch = searchInput.contains(e.target) || 
                                       searchInput.closest('.search_box')?.contains(e.target);
            const isClickInsideDropdown = dropdownElement && dropdownElement.contains(e.target);
            
            if (!isClickInsideSearch && !isClickInsideDropdown && dropdownElement.style.display === 'block') {
                hideDropdown();
            }
        });
        window.searchClickHandlerAdded = true;
    }
    
    console.log('✅ Search initialized!');
}

// ========== CREATE DROPDOWN WITH FORCE ==========
function createDropdown() {
    // Remove old if exists
    const old = document.getElementById('search_suggestions_ultimate');
    if (old) old.remove();
    
    // Create new dropdown
    dropdownElement = document.createElement('div');
    dropdownElement.id = 'search_suggestions_ultimate';
    
    // Check if mobile
    const isMobile = window.innerWidth <= 768;
    
    // FIXED positioning for mobile, absolute for desktop
    dropdownElement.style.cssText = `
        position: ${isMobile ? 'fixed' : 'absolute'} !important;
        background: white !important;
        border: 2px solid #667eea !important;
        border-radius: 12px !important;
        max-height: ${isMobile ? 'calc(100vh - 180px)' : '400px'} !important;
        overflow-y: auto !important;
        overflow-x: hidden !important;
        box-shadow: 0 15px 40px rgba(0,0,0,0.25) !important;
        z-index: 10000 !important;
        display: none !important;
        width: ${isMobile ? '90%' : 'auto'} !important;
        -webkit-overflow-scrolling: touch !important;
    `;
    
    document.body.appendChild(dropdownElement);
    
    console.log('✅ Dropdown created and attached to body');
}

// ========== POSITION DROPDOWN BELOW SEARCH INPUT ==========
function positionDropdown() {
    const searchInput = document.getElementById('search_products');
    if (!searchInput || !dropdownElement) {
        console.warn('⚠️ Cannot position dropdown - missing elements');
        return;
    }
    
    const rect = searchInput.getBoundingClientRect();
    const isMobile = window.innerWidth <= 768;
    const header = document.querySelector('header');
    const headerHeight = header ? header.offsetHeight : 160;
    
    if (isMobile) {
        // Fixed positioning for mobile - adjust based on actual header height
        const topPosition = Math.max(headerHeight + 5, 150);
        dropdownElement.style.top = topPosition + 'px';
        dropdownElement.style.left = '5%';
        dropdownElement.style.right = '5%';
        dropdownElement.style.width = '90%';
    } else {
        // Absolute positioning for desktop
        dropdownElement.style.top = (rect.bottom + window.scrollY + 5) + 'px';
        dropdownElement.style.left = rect.left + 'px';
        dropdownElement.style.width = Math.min(rect.width, 600) + 'px';
    }
    
    console.log('📍 Dropdown positioned at:', {
        top: dropdownElement.style.top,
        left: dropdownElement.style.left,
        width: dropdownElement.style.width,
        isMobile: isMobile
    });
}

// ========== SHOW SUGGESTIONS ==========
function showSuggestions(searchTerm) {
    if (!dropdownElement || allProducts.length === 0) {
        console.warn('⚠️ Dropdown or products not ready');
        return;
    }
    
    console.log('🔍 Searching for:', searchTerm);
    
    const term = searchTerm.toLowerCase().trim();
    if (!term) {
        hideDropdown();
        return;
    }
    
    // Get selected category if exists
    const categorySelect = document.getElementById('category');
    const selectedCategory = categorySelect ? categorySelect.value : 'All category';
    
    const matches = allProducts.filter(p => {
        // Check category filter
        if (selectedCategory && selectedCategory !== 'All category') {
            const productCategory = (p.catetory || p.category || '').toLowerCase();
            const selectedCat = selectedCategory.toLowerCase();
            if (productCategory !== selectedCat && !productCategory.includes(selectedCat)) {
                return false;
            }
        }
        
        // Check search term in various fields
        return (p.name && p.name.toLowerCase().includes(term)) ||
               (p.description && p.description.toLowerCase().includes(term)) ||
               (p.brand && p.brand.toLowerCase().includes(term)) ||
               (p.catetory && p.catetory.toLowerCase().includes(term)) ||
               (p.category && p.category.toLowerCase().includes(term));
    }).slice(0, 8);
    
    console.log('✅ Found matches:', matches.length);
    
    if (matches.length === 0) {
        dropdownElement.innerHTML = `
            <div style="padding: 30px; text-align: center; color: #999;">
                <i class="fa-solid fa-magnifying-glass" style="font-size: 40px; margin-bottom: 10px; display: block;"></i>
                <p style="margin: 0; font-size: 14px;">No results for "${searchTerm}"</p>
            </div>
        `;
    } else {
        dropdownElement.innerHTML = matches.map(p => {
            const discount = p.old_price ? Math.floor(((p.old_price - p.price) / p.old_price) * 100) : 0;
            
            return `
                <div onclick="selectProduct(${p.id})" style="
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    padding: 12px 15px;
                    cursor: pointer;
                    border-bottom: 1px solid #eee;
                    transition: background 0.2s;
                " onmouseover="this.style.background='#f5f5f5'" onmouseout="this.style.background='white'">
                    <img src="${p.img || 'Ecommerce Website/img/default-product.png'}" 
                         onerror="this.onerror=null; this.src='Ecommerce Website/img/default-product.png';" 
                         style="
                            width: 60px;
                            height: 60px;
                            object-fit: contain;
                            border-radius: 8px;
                            border: 1px solid #ddd;
                            flex-shrink: 0;
                            background: #f8f9fa;
                            padding: 4px;
                         ">
                    <div style="flex: 1; min-width: 0;">
                        <p style="
                            margin: 0 0 5px 0;
                            font-size: 14px;
                            font-weight: 600;
                            color: #333;
                            overflow: hidden;
                            text-overflow: ellipsis;
                            white-space: nowrap;
                        ">${highlightText(p.name, searchTerm)}</p>
                        <div style="display: flex; gap: 8px; align-items: center;">
                            <span style="font-weight: 700; color: #667eea; font-size: 15px;">${p.price} DH</span>
                            ${p.old_price ? `<span style="text-decoration: line-through; color: #999; font-size: 12px;">${p.old_price} DH</span>` : ''}
                            ${discount > 0 ? `<span style="background: #e74c3c; color: white; padding: 2px 8px; border-radius: 10px; font-size: 10px; font-weight: 700;">-${discount}%</span>` : ''}
                        </div>
                    </div>
                </div>
            `;
        }).join('');
    }
    
    // Position and show
    positionDropdown();
    dropdownElement.style.display = 'block';
    
    console.log('✅ Dropdown visible:', dropdownElement.style.display);
}

// ========== HIDE DROPDOWN ==========
function hideDropdown() {
    if (dropdownElement) {
        dropdownElement.style.display = 'none';
    }
    // Clear any pending timeouts
    if (inputTimeout) {
        clearTimeout(inputTimeout);
        inputTimeout = null;
    }
}

// ========== HIGHLIGHT TEXT ==========
function highlightText(text, search) {
    if (!text || !search) return text;
    const regex = new RegExp(`(${search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
    return text.replace(regex, '<span style="background: #fff3cd; padding: 2px 4px; border-radius: 3px; font-weight: 700;">$1</span>');
}

// ========== SELECT PRODUCT ==========
window.selectProduct = function(id) {
    console.log('🛒 Selecting product:', id);
    hideDropdown();
    window.location.href = `product-details.html?id=${id}`;
};

// ========== PERFORM SEARCH ==========
function performSearch(searchTerm) {
    console.log('🔍 Performing full search:', searchTerm);
    
    const term = searchTerm.toLowerCase().trim();
    if (!term) {
        console.warn('⚠️ Empty search term');
        return;
    }
    
    // Get selected category if exists
    const categorySelect = document.getElementById('category');
    const selectedCategory = categorySelect ? categorySelect.value : 'All category';
    
    const results = allProducts.filter(p => {
        // Check category filter
        if (selectedCategory && selectedCategory !== 'All category') {
            const productCategory = (p.catetory || p.category || '').toLowerCase();
            const selectedCat = selectedCategory.toLowerCase();
            if (productCategory !== selectedCat && !productCategory.includes(selectedCat)) {
                return false;
            }
        }
        
        // Check search term in various fields
        return (p.name && p.name.toLowerCase().includes(term)) ||
               (p.description && p.description.toLowerCase().includes(term)) ||
               (p.brand && p.brand.toLowerCase().includes(term)) ||
               (p.catetory && p.catetory.toLowerCase().includes(term)) ||
               (p.category && p.category.toLowerCase().includes(term));
    });
    
    console.log('✅ Found results:', results.length);
    displayResults(results, searchTerm);
}

// ========== DISPLAY RESULTS ==========
function displayResults(products, searchTerm) {
    // Hide main content
    document.querySelectorAll('.slider_products, .banners, .banners_4, .slider, .flip_cards_section').forEach(el => {
        el.style.display = 'none';
    });
    
    // Create or get results container
    let container = document.getElementById('search_results_section');
    if (!container) {
        container = document.createElement('div');
        container.id = 'search_results_section';
        container.style.cssText = 'background: #f8f9fa; padding: 40px 0; min-height: 500px;';
        document.querySelector('header').insertAdjacentElement('afterend', container);
    }
    
    container.innerHTML = `
        <div class="container">
            <div style="text-align: center; padding: 30px; background: white; border-radius: 15px; margin-bottom: 30px; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                <h2 style="font-size: 28px; margin-bottom: 15px; color: #333;">
                    <i class="fa-solid fa-magnifying-glass" style="color: #667eea;"></i>
                    Results for "${searchTerm}"
                </h2>
                <p style="color: #666; margin-bottom: 20px; font-size: 16px;">
                    Found <strong style="color: #667eea;">${products.length}</strong> product${products.length !== 1 ? 's' : ''}
                </p>
                <button onclick="resetSearch()" style="padding: 12px 30px; background: linear-gradient(135deg, #e74c3c, #c0392b); color: white; border: none; border-radius: 8px; cursor: pointer; font-weight: 600; font-size: 15px; box-shadow: 0 4px 15px rgba(231, 76, 60, 0.3); transition: transform 0.2s;" onmouseover="this.style.transform='translateY(-2px)'" onmouseout="this.style.transform='translateY(0)'">
                    <i class="fa-solid fa-xmark"></i> Close Search
                </button>
            </div>
            <div id="search_results_grid" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 24px;"></div>
        </div>
    `;
    
    const grid = document.getElementById('search_results_grid');
    
    if (products.length === 0) {
        grid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 60px 20px;">
                <i class="fa-solid fa-box-open" style="font-size: 70px; color: #ccc; margin-bottom: 20px; display: block;"></i>
                <h3 style="font-size: 22px; color: #666; margin-bottom: 10px;">No products found</h3>
                <p style="color: #999;">Try different keywords or browse our categories</p>
            </div>
        `;
        return;
    }
    
    const cart = typeof getCart === 'function' ? getCart() : [];
    const cartIds = cart.map(item => item.id);
    
    grid.innerHTML = products.map(p => {
        const inCart = cartIds.includes(p.id);
        const discount = p.old_price ? Math.floor(((p.old_price - p.price) / p.old_price) * 100) : 0;
        
        return `
            <div class="product">
                ${discount > 0 ? `<span class="sale_present">-${discount}%</span>` : ''}
                <div class="img_product">
                    <a href="product-details.html?id=${p.id}">
                        <img src="${p.img}" alt="${p.name}">
                    </a>
                </div>
                <div class="stars">
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                </div>
                <p class="name_product">
                    <a href="product-details.html?id=${p.id}">${p.name}</a>
                </p>
                <div class="price">
                    <p><span>${p.price} DH</span></p>
                    ${p.old_price ? `<p class="old_price">${p.old_price} DH</p>` : ''}
                </div>
                <div class="icons">
                    <span class="btn_add_cart ${inCart ? 'active' : ''}" data-id="${p.id}">
                        <i class="fa-solid fa-cart-shopping"></i> ${inCart ? 'In cart' : 'Add to cart'}
                    </span>
                    <span class="icon_product"><i class="fa-regular fa-heart"></i></span>
                </div>
            </div>
        `;
    }).join('');
    
    // Add to cart functionality
    setTimeout(() => {
        grid.querySelectorAll(".btn_add_cart").forEach(btn => {
            btn.addEventListener("click", function() {
                const id = parseInt(this.getAttribute('data-id'));
                const prod = allProducts.find(p => p.id === id);
                if (prod && typeof addToCart === 'function') {
                    addToCart(prod);
                }
            });
        });
    }, 100);
    
    container.scrollIntoView({ behavior: 'smooth' });
}

// ========== RESET SEARCH ==========
window.resetSearch = function() {
    console.log('🔄 Resetting search');
    
    // Show main content
    document.querySelectorAll('.slider_products, .banners, .banners_4, .slider, .flip_cards_section').forEach(el => {
        el.style.display = 'block';
    });
    
    // Remove results
    const container = document.getElementById('search_results_section');
    if (container) container.remove();
    
    // Clear input
    const searchInput = document.getElementById('search_products');
    if (searchInput) searchInput.value = '';
    
    hideDropdown();
    window.scrollTo({ top: 0, behavior: 'smooth' });
};

// ========== REPOSITION ON SCROLL/RESIZE ==========
window.addEventListener('scroll', () => {
    if (dropdownElement && dropdownElement.style.display === 'block') {
        const isMobile = window.innerWidth <= 768;
        if (!isMobile) {
            positionDropdown();
        }
    }
});

window.addEventListener('resize', () => {
    if (dropdownElement && dropdownElement.style.display === 'block') {
        // Recreate dropdown with new mobile/desktop settings
        const isMobile = window.innerWidth <= 768;
        dropdownElement.style.position = isMobile ? 'fixed' : 'absolute';
        dropdownElement.style.width = isMobile ? '90%' : 'auto';
        dropdownElement.style.maxHeight = isMobile ? 'calc(100vh - 180px)' : '400px';
        positionDropdown();
    }
});

// ========== START ==========
console.log('🚀 Ultimate Search System Loading...');

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', loadProducts);
} else {
    loadProducts();
}

console.log('✅ Search script loaded!');