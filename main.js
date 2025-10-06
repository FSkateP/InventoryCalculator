// Set fixed currency to South African Rand
const currency = {
  code: 'ZAR',
  symbol: 'R',
  name: 'South African Rand'
};

// Sample supplier data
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

// Currency helpers
function formatCurrency(amount) {
  return `${currency.symbol}${amount.toFixed(2)}`;
}
function updateCurrencyDisplay() {
  document.querySelectorAll('.currency-symbol').forEach(el => {
    el.textContent = currency.symbol;
  });
}
function capitalizeFirstLetter(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}
function getRatingStars(rating) {
  let stars = '';
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  for (let i = 1; i <= 5; i++) {
    if (i <= full) stars += '<i class="fas fa-star"></i>';
    else if (i === full + 1 && half) stars += '<i class="fas fa-star-half-alt"></i>';
    else stars += '<i class="far fa-star"></i>';
  }
  return stars;
}

// Main calculator
function calculateCandle() {
  const dimensionUnit = document.getElementById('dimensionUnit')?.value || 'cm';
  const volumeUnit = document.getElementById('volumeUnit')?.value || 'ml';
  const sizingMethod = document.getElementById('sizingMethod').value;
  const quantity = parseFloat(document.getElementById('quantity').value) || 1;

  const waxPrice = parseFloat(document.getElementById('waxPrice').value) || 0;
  const fragrancePrice = parseFloat(document.getElementById('fragrancePrice').value) || 0;
  const containerPrice = parseFloat(document.getElementById('containerPrice').value) || 0;
  const fragranceLoad = parseFloat(document.getElementById('fragranceLoad').value) || 10;
  const wickPrice = parseFloat(document.getElementById('wickPrice').value) || 0;
  const labelPrice = parseFloat(document.getElementById('labelPrice').value) || 0;
  const profitMargin = parseFloat(document.getElementById('profitMargin').value) || 0;

  // 🔹 Step 1: Container volume
  let containerVolume; // in ml
  if (sizingMethod === 'dimensions') {
    const diameter = parseFloat(document.getElementById('diameter').value) || 0;
    const height = parseFloat(document.getElementById('height').value) || 0;
    const dCm = dimensionUnit === 'mm' ? diameter / 10 : diameter;
    const hCm = dimensionUnit === 'mm' ? height / 10 : height;
    containerVolume = Math.PI * Math.pow(dCm / 2, 2) * hCm; // ml (since cm³ ≈ ml)
  } else {
    let v = parseFloat(document.getElementById('containerMl').value) || 0;
    if (volumeUnit === 'l') containerVolume = v * 1000;
    else if (volumeUnit === 'oz') containerVolume = v * 29.5735;
    else containerVolume = v;
  }

  // 🔹 Step 2: Wax & fragrance per candle
  const waxDensity = 0.9; // g/ml
  const waxWeightG = containerVolume * waxDensity; // g per candle
  const waxWeightKg = waxWeightG / 1000; // kg per candle

  const fragranceWeightG = (waxWeightG * fragranceLoad) / 100; // g per candle
  const fragranceWeightKg = fragranceWeightG / 1000;

  // 🔹 Step 3: Costs per candle
  const waxCost = waxWeightKg * waxPrice;
  const fragranceCost = fragranceWeightKg * fragrancePrice;
  const containerCost = containerPrice;
  const wickCost = wickPrice;
  const labelCost = labelPrice;

  const totalCostPerCandle = waxCost + fragranceCost + containerCost + wickCost + labelCost;
  const totalCost = totalCostPerCandle * quantity;

  // 🔹 Step 4: Selling price & profit
  const sellingPricePerCandle = totalCostPerCandle * (1 + profitMargin / 100);
  const totalSellingPrice = sellingPricePerCandle * quantity;
  const profitPerCandle = sellingPricePerCandle - totalCostPerCandle;
  const totalProfit = profitPerCandle * quantity;

  // 🔹 Step 5: Results output
  document.getElementById('results').innerHTML = `
    <div class="result-card">
      <h3>Materials (per candle)</h3>
      <div class="result-item"><span>Wax Required:</span><span>${waxWeightG.toFixed(2)} g</span></div>
      <div class="result-item"><span>Fragrance Required:</span><span>${fragranceWeightG.toFixed(2)} g</span></div>
      <div class="result-item"><span>Container Volume:</span><span>${containerVolume.toFixed(2)} ml</span></div>
    </div>
    <div class="result-card">
      <h3>Total Materials (${quantity} candles)</h3>
      <div class="result-item"><span>Total Wax:</span><span>${(waxWeightG * quantity).toFixed(2)} g</span></div>
      <div class="result-item"><span>Total Fragrance:</span><span>${(fragranceWeightG * quantity).toFixed(2)} g</span></div>
    </div>
    <div class="result-card">
      <h3>Costs Per Candle</h3>
      <div class="result-item"><span>Wax Cost:</span><span>${formatCurrency(waxCost)}</span></div>
      <div class="result-item"><span>Fragrance Cost:</span><span>${formatCurrency(fragranceCost)}</span></div>
      <div class="result-item"><span>Container Cost:</span><span>${formatCurrency(containerCost)}</span></div>
      <div class="result-item"><span>Wick Cost:</span><span>${formatCurrency(wickCost)}</span></div>
      <div class="result-item"><span>Label Cost:</span><span>${formatCurrency(labelCost)}</span></div>
      <div class="result-item total"><span>Total Cost Per Candle:</span><span>${formatCurrency(totalCostPerCandle)}</span></div>
    </div>
    <div class="result-card">
      <h3>Pricing (${quantity} candles)</h3>
      <div class="result-item"><span>Total Cost:</span><span>${formatCurrency(totalCost)}</span></div>
      <div class="result-item"><span>Selling Price Per Candle:</span><span>${formatCurrency(sellingPricePerCandle)}</span></div>
      <div class="result-item"><span>Total Selling Price:</span><span>${formatCurrency(totalSellingPrice)}</span></div>
      <div class="result-item profit"><span>Profit Per Candle:</span><span>${formatCurrency(profitPerCandle)}</span></div>
      <div class="result-item profit"><span>Total Profit:</span><span>${formatCurrency(totalProfit)}</span></div>
    </div>
  `;
}


// Function to create order summary
function createOrder() {
  const quantity = parseFloat(document.getElementById('quantity').value) || 1;

  // Get material inputs
  const waxPrice = parseFloat(document.getElementById('waxPrice').value) || 0;
  const fragrancePrice = parseFloat(document.getElementById('fragrancePrice').value) || 0;
  const containerPrice = parseFloat(document.getElementById('containerPrice').value) || 0;
  const wickPrice = parseFloat(document.getElementById('wickPrice').value) || 0;
  const labelPrice = parseFloat(document.getElementById('labelPrice').value) || 0;

  // Calculate total spend per supplier
  const waxTotal = waxPrice * quantity;       // already priced per candle
  const fragranceTotal = fragrancePrice * quantity;
  const containerTotal = containerPrice * quantity;
  const wickTotal = wickPrice * quantity;
  const labelTotal = labelPrice * quantity;

  // Build order summary HTML
  const orderSummary = `
    <h4 class="mb-3">Order for ${quantity} candles</h4>
    <table class="table table-bordered">
      <thead class="table-light">
        <tr>
          <th>Item</th>
          <th>Unit Price</th>
          <th>Qty</th>
          <th>Total</th>
        </tr>
      </thead>
      <tbody>
        <tr><td>Wax</td><td>${formatCurrency(waxPrice)}</td><td>${quantity}</td><td>${formatCurrency(waxTotal)}</td></tr>
        <tr><td>Fragrance</td><td>${formatCurrency(fragrancePrice)}</td><td>${quantity}</td><td>${formatCurrency(fragranceTotal)}</td></tr>
        <tr><td>Containers</td><td>${formatCurrency(containerPrice)}</td><td>${quantity}</td><td>${formatCurrency(containerTotal)}</td></tr>
        <tr><td>Wicks</td><td>${formatCurrency(wickPrice)}</td><td>${quantity}</td><td>${formatCurrency(wickTotal)}</td></tr>
        <tr><td>Labels</td><td>${formatCurrency(labelPrice)}</td><td>${quantity}</td><td>${formatCurrency(labelTotal)}</td></tr>
        <tr class="table-success">
          <td colspan="3"><strong>Grand Total</strong></td>
          <td><strong>${formatCurrency(waxTotal + fragranceTotal + containerTotal + wickTotal + labelTotal)}</strong></td>
        </tr>
      </tbody>
    </table>
  `;

  document.getElementById('orderSummary').innerHTML = orderSummary;
  
  document.getElementById('confirmOrderBtn').addEventListener('click', () => {
  const summaryHtml = document.getElementById('orderSummary').innerHTML;

  const orderDetails = {
    userLocation: document.getElementById('userLocation').value,
    summary: summaryHtml,
    date: new Date().toISOString()
  };

  placeOrder(orderDetails);
});
}

// Mock order placement function
function placeOrder(orderDetails) {
  // For MVP, just simulate an order number
  const orderId = "ORD-" + Math.floor(Math.random() * 1000000);

  // In real app: here we’d send orderDetails to a backend (Node, Firebase, etc.)
  console.log("Order placed:", orderDetails);

  // Show confirmation
  document.getElementById('orderSummary').innerHTML += `
    <div class="alert alert-success mt-3">
      ✅ Order placed successfully!<br>
      Order ID: <strong>${orderId}</strong><br>
      We’ll contact suppliers and arrange delivery.
    </div>
  `;
}


// Event listener
document.addEventListener('DOMContentLoaded', () => {
  const createOrderBtn = document.getElementById('createOrderBtn');
  if (createOrderBtn) {
    createOrderBtn.addEventListener('click', createOrder);
  }

  const confirmOrderBtn = document.getElementById('confirmOrderBtn');
  if (confirmOrderBtn) {
    confirmOrderBtn.addEventListener('click', () => {
      alert("✅ Order confirmed! Suppliers will be contacted.");
      // Later: send order to backend/email/Google Sheets
    });
  }
});


// Toggle helpers
function toggleSizingMethod() {
  const method = document.getElementById('sizingMethod').value;
  document.getElementById('volumeInputs').style.display = method === 'volume' ? 'block' : 'none';
  document.getElementById('dimensionsInputs').style.display = method === 'dimensions' ? 'block' : 'none';
}
function updateDimensionUnitDisplay() {
  const unit = document.getElementById('dimensionUnit').value;
  document.querySelectorAll('.dimension-unit-display').forEach(el => el.textContent = unit);
}

// Supplier rendering
function displaySupplierResults(supplierType, userLocation) {
  const resultsDiv = document.getElementById(`${supplierType}SuppliersResults`);
  resultsDiv.innerHTML = '';

  const list = suppliers[supplierType] || [];
  const filtered = list.filter(s =>
    !userLocation ||
    s.location.toLowerCase() === userLocation.toLowerCase() ||
    s.location.toLowerCase() === 'nationwide'
  );

  if (filtered.length === 0) {
    resultsDiv.innerHTML = `<div class="alert alert-info">No ${supplierType} suppliers found.</div>`;
    return;
  }

  filtered.sort((a, b) => b.rating - a.rating).forEach(s => {
    const card = document.createElement('div');
    card.className = 'supplier-card p-3 mb-3 border rounded';
    card.innerHTML = `
      <h4>${s.name}</h4>
      <p><strong>Location:</strong> ${capitalizeFirstLetter(s.location)}</p>
      <p><strong>Price:</strong> ${formatCurrency(s.price)}
        <button type="button" class="btn btn-sm btn-outline-primary use-price-btn"
                data-price="${s.price}" data-type="${supplierType}">Use Price</button>
      </p>
      <p><strong>Rating:</strong> ${getRatingStars(s.rating)}</p>
      <p><strong>Contact:</strong> <a href="tel:${s.contact}">${s.contact}</a></p>
      <p><strong>Website:</strong> <a href="//${s.website}" target="_blank">${s.website}</a></p>
    `;
    resultsDiv.appendChild(card);

    card.querySelector('.use-price-btn').addEventListener('click', () => {
      const field = document.getElementById(`${supplierType}Price`);
      if (field) {
        field.value = s.price.toFixed(2);
        calculateCandle();
      }
    });
  });
}

// Init
document.addEventListener('DOMContentLoaded', () => {
  updateCurrencyDisplay();
  toggleSizingMethod();

  document.getElementById('calculateBtn')?.addEventListener('click', calculateCandle);
  document.getElementById('sizingMethod')?.addEventListener('change', toggleSizingMethod);
  document.getElementById('dimensionUnit')?.addEventListener('change', updateDimensionUnitDisplay);

  const locationSelect = document.getElementById('userLocation');

  document.getElementById('findWaxSuppliers').addEventListener('click', () =>
    displaySupplierResults('wax', locationSelect?.value || ''));
  document.getElementById('findFragranceSuppliers').addEventListener('click', () =>
    displaySupplierResults('fragrance', locationSelect?.value || ''));
  document.getElementById('findContainerSuppliers').addEventListener('click', () =>
    displaySupplierResults('container', locationSelect?.value || ''));
  document.getElementById('findWickSuppliers').addEventListener('click', () =>
    displaySupplierResults('wick', locationSelect?.value || ''));
  document.getElementById('findLabelSuppliers').addEventListener('click', () =>
    displaySupplierResults('label', locationSelect?.value || ''));
});
