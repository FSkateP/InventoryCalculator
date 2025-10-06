// Set fixed currency to South African Rand
const currency = {
    code: 'ZAR',
    symbol: 'R',
    name: 'South African Rand'
};

// Sample supplier data (in a real app, this would come from a database)
const suppliers = {
    wax: [
        { name: "Candle Wax Suppliers", location: "johannesburg", price: 85.00, rating: 4.5, contact: "011-123-4567", website: "www.candlewax.co.za" },
        { name: "Cape Wax Co.", location: "capetown", price: 90.00, rating: 4.7, contact: "021-234-5678", website: "www.capewax.co.za" },
        { name: "Durban Wax Distributors", location: "durban", price: 82.50, rating: 4.2, contact: "031-345-6789", website: "www.durbanwax.co.za" },
        { name: "Pretoria Candle Supplies", location: "pretoria", price: 87.00, rating: 4.4, contact: "012-456-7890", website: "www.pretoriacandle.co.za" },
        { name: "National Wax Suppliers", location: "nationwide", price: 95.00, rating: 4.8, contact: "086-567-8901", website: "www.nationalwax.co.za" }
    ],
    fragrance: [
        { name: "Scent Masters", location: "johannesburg", price: 350.00, rating: 4.6, contact: "011-234-5678", website: "www.scentmasters.co.za" },
        { name: "Cape Fragrance", location: "capetown", price: 375.00, rating: 4.8, contact: "021-345-6789", website: "www.capefragrance.co.za" },
        { name: "Durban Scents", location: "durban", price: 340.00, rating: 4.3, contact: "031-456-7890", website: "www.durbanscents.co.za" },
        { name: "Pretoria Fragrance Oils", location: "pretoria", price: 360.00, rating: 4.5, contact: "012-567-8901", website: "www.pretoriafragrance.co.za" },
        { name: "National Fragrance Distributors", location: "nationwide", price: 390.00, rating: 4.9, contact: "086-678-9012", website: "www.nationalfragrance.co.za" }
    ],
    container: [
        { name: "Glass Container Co.", location: "johannesburg", price: 15.00, rating: 4.4, contact: "011-345-6789", website: "www.glasscontainer.co.za" },
        { name: "Cape Containers", location: "capetown", price: 16.50, rating: 4.6, contact: "021-456-7890", website: "www.capecontainers.co.za" },
        { name: "Durban Jars & Containers", location: "durban", price: 14.00, rating: 4.2, contact: "031-567-8901", website: "www.durbanjars.co.za" },
        { name: "Pretoria Glass Works", location: "pretoria", price: 15.50, rating: 4.3, contact: "012-678-9012", website: "www.pretoriaglass.co.za" },
        { name: "National Container Suppliers", location: "nationwide", price: 17.00, rating: 4.7, contact: "086-789-0123", website: "www.nationalcontainers.co.za" }
    ],
    wick: [
        { name: "Wick Masters", location: "johannesburg", price: 2.50, rating: 4.5, contact: "011-456-7890", website: "www.wickmasters.co.za" },
        { name: "Cape Wicks", location: "capetown", price: 2.75, rating: 4.7, contact: "021-567-8901", website: "www.capewicks.co.za" },
        { name: "Durban Wick Suppliers", location: "durban", price: 2.40, rating: 4.3, contact: "031-678-9012", website: "www.durbanwicks.co.za" },
        { name: "Pretoria Wick Co.", location: "pretoria", price: 2.60, rating: 4.4, contact: "012-789-0123", website: "www.pretoriawick.co.za" },
        { name: "National Wick Distributors", location: "nationwide", price: 2.80, rating: 4.8, contact: "086-890-1234", website: "www.nationalwick.co.za" }
    ],
    label: [
        { name: "Label Printers", location: "johannesburg", price: 3.50, rating: 4.3, contact: "011-567-8901", website: "www.labelprinters.co.za" },
        { name: "Cape Labels", location: "capetown", price: 3.75, rating: 4.5, contact: "021-678-9012", website: "www.capelabels.co.za" },
        { name: "Durban Label Co.", location: "durban", price: 3.25, rating: 4.1, contact: "031-789-0123", website: "www.durbanlabel.co.za" },
        { name: "Pretoria Print & Label", location: "pretoria", price: 3.60, rating: 4.2, contact: "012-890-1234", website: "www.pretoriaprint.co.za" },
        { name: "National Label Suppliers", location: "nationwide", price: 3.90, rating: 4.6, contact: "086-901-2345", website: "www.nationallabel.co.za" }
    ]
};

// Function to format currency in ZAR
function formatCurrency(amount) {
    return `${currency.symbol}${amount.toFixed(2)}`;
}

// Function to update all currency displays to ZAR
function updateCurrencyDisplay() {
    // Update currency symbols in labels
    const currencySymbols = document.querySelectorAll('.currency-symbol');
    
    currencySymbols.forEach(el => {
        el.textContent = currency.symbol;
    });
}

// Function to capitalize the first letter of a string
function capitalizeFirstLetter(string) {
    return string.charAt(0).toUpperCase() + string.slice(1);
}

// Function to generate HTML for rating stars
function getRatingStars(rating) {
    let starsHTML = '';
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    
    for (let i = 1; i <= 5; i++) {
        if (i <= fullStars) {
            starsHTML += '<i class="fas fa-star"></i>';
        } else if (i === fullStars + 1 && hasHalfStar) {
            starsHTML += '<i class="fas fa-star-half-alt"></i>';
        } else {
            starsHTML += '<i class="far fa-star"></i>';
        }
    }
    
    return starsHTML;
}

function calculateCandle() {
    // Get unit selections
    const dimensionUnit = document.getElementById('dimensionUnit')?.value || 'cm';
    const volumeUnit = document.getElementById('volumeUnit')?.value || 'ml'; 
    
    // Get input values
    const sizingMethod = document.getElementById('sizingMethod').value;
    const quantity = parseFloat(document.getElementById('quantity').value) || 1;
    const waxPrice = parseFloat(document.getElementById('waxPrice').value) || 0;
    const fragrancePrice = parseFloat(document.getElementById('fragrancePrice').value) || 0;
    const containerPrice = parseFloat(document.getElementById('containerPrice').value) || 0;
    const fragranceLoad = parseFloat(document.getElementById('fragranceLoad').value) || 10;
    const wickPrice = parseFloat(document.getElementById('wickPrice').value) || 0;
    const labelPrice = parseFloat(document.getElementById('labelPrice').value) || 0;
    const profitMargin = parseFloat(document.getElementById('profitMargin').value) || 0;

    // Calculate container volume
    let containerVolume; // This will be in ml
    if (sizingMethod === 'dimensions') {
        const diameter = parseFloat(document.getElementById('diameter').value) || 0;
        const height = parseFloat(document.getElementById('height').value) || 0;
        
        // Convert dimensions to cm if they're in mm
        const diameterInCm = dimensionUnit === 'mm' ? diameter / 10 : diameter;
        const heightInCm = dimensionUnit === 'mm' ? height / 10 : height;
        
        // Calculate volume in ml (π * r² * h)
        const radius = diameterInCm / 2;
        containerVolume = Math.PI * Math.pow(radius, 2) * heightInCm;
    } else {
        // Get volume directly from input
        let inputVolume = parseFloat(document.getElementById('containerMl').value) || 0;
        
        // Convert to ml if necessary
        if (volumeUnit === 'l') {
            containerVolume = inputVolume * 1000;
        } else if (volumeUnit === 'oz') {
            containerVolume = inputVolume * 29.5735; // 1 fl oz = 29.5735 ml
        } else {
            containerVolume = inputVolume;
        }
    }
    
    // Calculate wax weight (assuming density of 0.9 g/ml for soy wax)
    const waxDensity = 0.9; // g/ml
    const waxWeight = (containerVolume * waxDensity) / 1000; // Convert to kg
    
    // Calculate fragrance weight
    const fragranceWeight = (waxWeight * fragranceLoad) / 100;
    
    // Calculate costs
    const waxCost = waxWeight * waxPrice;
    const fragranceCost = fragranceWeight * fragrancePrice;
    const containerCost = containerPrice;
    const wickCost = wickPrice;
    const labelCost = labelPrice;
    
    // Calculate total cost per candle
    const totalCostPerCandle = waxCost + fragranceCost + containerCost + wickCost + labelCost;
    
    // Calculate total cost for all candles
    const totalCost = totalCostPerCandle * quantity;
    
    // Calculate selling price with profit margin
    const sellingPricePerCandle = totalCostPerCandle * (1 + profitMargin / 100);
    const totalSellingPrice = sellingPricePerCandle * quantity;
    
    // Calculate profit
    const profitPerCandle = sellingPricePerCandle - totalCostPerCandle;
    const totalProfit = profitPerCandle * quantity;
    
    // Display results
    const resultsDiv = document.getElementById('results');
    
    resultsDiv.innerHTML = `
        <div class="result-card">
            <h3>Materials</h3>
            <div class="result-item">
                <span>Wax Required:</span>
                <span>${(waxWeight * 1000).toFixed(2)} g</span>
            </div>
            <div class="result-item">
                <span>Fragrance Required:</span>
                <span>${(fragranceWeight * 1000).toFixed(2)} g</span>
            </div>
            <div class="result-item">
                <span>Container Volume:</span>
                <span>${containerVolume.toFixed(2)} ml</span>
            </div>
        </div>
        
        <div class="result-card">
            <h3>Costs Per Candle</h3>
            <div class="result-item">
                <span>Wax Cost:</span>
                <span>${formatCurrency(waxCost)}</span>
            </div>
            <div class="result-item">
                <span>Fragrance Cost:</span>
                <span>${formatCurrency(fragranceCost)}</span>
            </div>
            <div class="result-item">
                <span>Container Cost:</span>
                <span>${formatCurrency(containerCost)}</span>
            </div>
            <div class="result-item">
                <span>Wick Cost:</span>
                <span>${formatCurrency(wickCost)}</span>
            </div>
            <div class="result-item">
                <span>Label Cost:</span>
                <span>${formatCurrency(labelCost)}</span>
            </div>
            <div class="result-item total">
                <span>Total Cost Per Candle:</span>
                <span>${formatCurrency(totalCostPerCandle)}</span>
            </div>
        </div>
        
        <div class="result-card">
            <h3>Pricing (${quantity} candles)</h3>
            <div class="result-item">
                <span>Total Cost:</span>
                <span>${formatCurrency(totalCost)}</span>
            </div>
            <div class="result-item">
                <span>Selling Price Per Candle:</span>
                <span>${formatCurrency(sellingPricePerCandle)}</span>
            </div>
            <div class="result-item">
                <span>Total Selling Price:</span>
                <span>${formatCurrency(totalSellingPrice)}</span>
            </div>
            <div class="result-item profit">
                <span>Profit Per Candle:</span>
                <span>${formatCurrency(profitPerCandle)}</span>
            </div>
            <div class="result-item profit">
                <span>Total Profit:</span>
                <span>${formatCurrency(totalProfit)}</span>
            </div>
        </div>
    `;
}

// Function to toggle between volume and dimensions inputs
function toggleSizingMethod() {
    const sizingMethod = document.getElementById('sizingMethod').value;
    const volumeInputs = document.getElementById('volumeInputs');
    const dimensionsInputs = document.getElementById('dimensionsInputs');
    
    if (sizingMethod === 'volume') {
        volumeInputs.style.display = 'block';
        dimensionsInputs.style.display = 'none';
    } else {
        volumeInputs.style.display = 'none';
        dimensionsInputs.style.display = 'block';
    }
}

// Function to update dimension unit display
function updateDimensionUnitDisplay() {
    const dimensionUnit = document.getElementById('dimensionUnit').value;
    const dimensionUnitDisplays = document.querySelectorAll('.dimension-unit-display');
    
    dimensionUnitDisplays.forEach(el => {
        el.textContent = dimensionUnit;
    });
}

// Function to filter suppliers based on user location
function filterSuppliersByLocation(supplierList, userLocation) {
    if (!userLocation) {
        return supplierList; // Return all suppliers if no location selected
    }
    
    // Filter suppliers by location or include nationwide suppliers
    return supplierList.filter(supplier =>
        supplier.location.toLowerCase() === userLocation.toLowerCase() ||
        supplier.location.toLowerCase() === 'nationwide'
    );
}

// Function to display supplier results
function displaySupplierResults(supplierType, userLocation) {
    const resultsDiv = document.getElementById('supplierResults');
    resultsDiv.innerHTML = ''; // clear previous
  
    // grab the array or fallback to empty
    const list = suppliers[supplierType] || [];
  
    // filter by userLocation or include nationwide
    const filtered = list.filter(s =>
      !userLocation ||
      s.location.toLowerCase() === userLocation.toLowerCase() ||
      s.location.toLowerCase() === 'nationwide'
    );
  
    if (filtered.length === 0) {
      resultsDiv.innerHTML = `
        <div class="alert alert-info">
          <i class="fas fa-info-circle me-2"></i>
          No ${supplierType} suppliers found in your area. Try a different location.
        </div>`;
      return;
    }
  
    // sort by rating desc and render each
    filtered
    .sort((a, b) => b.rating - a.rating)
    .forEach(s => {
      const card = document.createElement('div');
      card.className = 'supplier-card p-3 mb-3 border rounded';
      card.innerHTML = `
        <h4 class="mb-1">${s.name}</h4>
        <p class="mb-1">
          <strong>Location:</strong> ${capitalizeFirstLetter(s.location)}
        </p>
        <p class="mb-1">
          <strong>Price:</strong> ${formatCurrency(s.price)}
          <button 
            type="button" 
            class="btn btn-sm btn-outline-primary use-price-btn" 
            data-price="${s.price}" 
            data-type="${supplierType}"
          >
            Use Price
          </button>
        </p>
        <p class="mb-1"><strong>Rating:</strong> ${getRatingStars(s.rating)}</p>
        <p class="mb-1">
          <strong>Contact:</strong>
          <a href="tel:${s.contact}">${s.contact}</a>
        </p>
        <p class="mb-0">
          <strong>Website:</strong>
          <a href="//${s.website}" target="_blank">${s.website}</a>
        </p>
      `;
      resultsDiv.appendChild(card);
  
      // wire the button to populate the calculator input
      const btn = card.querySelector('.use-price-btn');
      btn.addEventListener('click', () => {
        // assumes your price inputs are named exactly: waxPrice, fragrancePrice, etc.
        const inputId = `${supplierType}Price`;
        const field = document.getElementById(inputId);
        if (field) {
          field.value = s.price.toFixed(2);
          field.dispatchEvent(new Event('input'));       // in case you listen to input-events
          calculateCandle();                             // auto-recalc if you want
        }
      });
    });
  }
  
  
// Event listeners
document.addEventListener('DOMContentLoaded', function() {
    // Initialize currency display
    updateCurrencyDisplay();
    
    // Add event listener for calculate button
    const calculateBtn = document.getElementById('calculateBtn');
    if (calculateBtn) {
        calculateBtn.addEventListener('click', calculateCandle);
    }
    
    // Add event listener for sizing method change
    const sizingMethod = document.getElementById('sizingMethod');
    if (sizingMethod) {
        sizingMethod.addEventListener('change', toggleSizingMethod);
    }
    
    // Add event listener for dimension unit change
    const dimensionUnit = document.getElementById('dimensionUnit');
    if (dimensionUnit) {
        dimensionUnit.addEventListener('change', updateDimensionUnitDisplay);
    }
    
    // Initialize the sizing method display
    toggleSizingMethod();
  
    const locationSelect = document.getElementById('userLocation');

document.getElementById('findWaxSuppliers').addEventListener('click', () => {
  displaySupplierResults('wax', locationSelect.value);
});
document.getElementById('findFragranceSuppliers').addEventListener('click', () => {
  displaySupplierResults('fragrance', locationSelect.value);
});
document.getElementById('findContainerSuppliers').addEventListener('click', () => {
  displaySupplierResults('container', locationSelect.value);
});
document.getElementById('findWickSuppliers').addEventListener('click', () => {
  displaySupplierResults('wick', locationSelect.value);
});
document.getElementById('findLabelSuppliers').addEventListener('click', () => {
  displaySupplierResults('label', locationSelect.value);
});

    
});