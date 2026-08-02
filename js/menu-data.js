const menuHTML = `
<section class="menu-section">
    <div class="menu-header">
        <h2>Delight In a new mix of the Coffee World</h2>
        <p>Explore all flavours of coffee with us. There is always a new cup worth experiencing</p>
    </div>
    <div class="menu-grid">
        <div class="menu-card">
            <img src="images/espresso.png" alt="Espresso">
            <h3>Espresso</h3>
            <p>Made by forcing nearly boiling water through finely-ground coffee beans.</p>
            <div class="menu-footer">
                <span class="price">Rp 25.000</span>
                <button class="btn-order-now">Order now</button>
            </div>
        </div>
        <div class="menu-card">
            <img src="images/mocha.png" alt="Mocha">
            <h3>Mocha</h3>
            <p>Combines espresso, chocolate, and steamed milk for a rich experience.</p>
            <div class="menu-footer">
                <span class="price">Rp 28.000</span>
                <button class="btn-order-now">Order now</button>
            </div>
        </div>
        <div class="menu-card">
            <img src="images/latte.png" alt="Latte">
            <h3>Latte</h3>
            <p>Popular coffee originating in Italy, now enjoyed all over the world.</p>
            <div class="menu-footer">
                <span class="price">Rp 30.000</span>
                <button class="btn-order-now">Order now</button>
            </div>
        </div>
        <div class="menu-card">
            <img src="images/cold brew.png" alt="Cold Brew">
            <h3>Cold Brew</h3>
            <p>Steeped coarsely ground beans in cold water for 12-24 hours.</p>
            <div class="menu-footer">
                <span class="price">Rp 32.000</span>
                <button class="btn-order-now">Order now</button>
            </div>
        </div>
        <div class="menu-card">
            <img src="images/cappuccino.png" alt="Cappuccino">
            <h3>Cappuccino</h3>
            <p>Classic Italian coffee with equal parts espresso, steamed milk and foam.</p>
            <div class="menu-footer">
                <span class="price">Rp 27.000</span>
                <button class="btn-order-now">Order now</button>
            </div>
        </div>
        <div class="menu-card">
            <img src="images/macchiato.png" alt="Macchiato">
            <h3>Macchiato</h3>
            <p>Espresso marked with a dollop of foamed milk for a bold flavor.</p>
            <div class="menu-footer">
                <span class="price">Rp 26.000</span>
                <button class="btn-order-now">Order now</button>
            </div>
        </div>
        <div class="menu-card">
            <img src="images/americano.png" alt="Americano">
            <h3>Americano</h3>
            <p>Espresso diluted with hot water, creating a smooth mild coffee.</p>
            <div class="menu-footer">
                <span class="price">Rp 22.000</span>
                <button class="btn-order-now">Order now</button>
            </div>
        </div>
        <div class="menu-card">
            <img src="images/vietnamese.png" alt="Vietnamese Coffee">
            <h3>Vietnamese Coffee</h3>
            <p>Strong drip coffee sweetened with condensed milk, hot or iced.</p>
            <div class="menu-footer">
                <span class="price">Rp 24.000</span>
                <button class="btn-order-now">Order now</button>
            </div>
        </div>
        <div class="menu-card">
            <img src="images/affogato coffee.png" alt="Affogato">
            <h3>Affogato</h3>
            <p>A shot of espresso poured over a scoop of vanilla ice cream.</p>
            <div class="menu-footer">
                <span class="price">Rp 35.000</span>
                <button class="btn-order-now">Order now</button>
            </div>
        </div>
        <div class="menu-card">
            <img src="images/flat white.png" alt="Flat White">
            <h3>Flat White</h3>
            <p>Espresso with microfoam milk, stronger than a latte, creamier than a cappuccino.</p>
            <div class="menu-footer">
                <span class="price">Rp 29.000</span>
                <button class="btn-order-now">Order now</button>
            </div>
        </div>
        <div class="menu-card">
            <img src="images/iced coffee.png" alt="Iced Coffee">
            <h3>Iced Coffee</h3>
            <p>Chilled brewed coffee served over ice, refreshing and smooth.</p>
            <div class="menu-footer">
                <span class="price">Rp 23.000</span>
                <button class="btn-order-now">Order now</button>
            </div>
        </div>
        <div class="menu-card">
            <img src="images/caramel.png" alt="Caramel Coffee">
            <h3>Caramel Coffee</h3>
            <p>Rich espresso blended with caramel syrup and creamy steamed milk.</p>
            <div class="menu-footer">
                <span class="price">Rp 31.000</span>
                <button class="btn-order-now">Order now</button>
            </div>
        </div>
        <div class="menu-card">
            <img src="images/turkish.png" alt="Turkish Coffee">
            <h3>Turkish Coffee</h3>
            <p>Finely ground coffee brewed in a cezve, strong and unfiltered.</p>
            <div class="menu-footer">
                <span class="price">Rp 24.000</span>
                <button class="btn-order-now">Order now</button>
            </div>
        </div>
        <div class="menu-card">
            <img src="images/frappe.png" alt="Frappe">
            <h3>Frappe</h3>
            <p>Blended iced coffee drink, creamy and refreshing with foam on top.</p>
            <div class="menu-footer">
                <span class="price">Rp 27.000</span>
                <button class="btn-order-now">Order now</button>
            </div>
        </div>
        <div class="menu-card">
            <img src="images/pour over.png" alt="Pour Over">
            <h3>Pour Over</h3>
            <p>Hand-poured brewing method that brings out subtle coffee flavors.</p>
            <div class="menu-footer">
                <span class="price">Rp 30.000</span>
                <button class="btn-order-now">Order now</button>
            </div>
        </div>
        <div class="menu-card">
            <img src="images/cortado .png" alt="Cortado">
            <h3>Cortado</h3>
            <p>Equal parts espresso and warm milk to reduce acidity and richness.</p>
            <div class="menu-footer">
                <span class="price">Rp 26.000</span>
                <button class="btn-order-now">Order now</button>
            </div>
        </div>
        <div class="menu-card">
            <img src="images/lungo.png" alt="Lungo">
            <h3>Lungo</h3>
            <p>A long espresso shot with more water for a milder, larger drink.</p>
            <div class="menu-footer">
                <span class="price">Rp 23.000</span>
                <button class="btn-order-now">Order now</button>
            </div>
        </div>
        <div class="menu-card">
            <img src="images/ristretto .png" alt="Ristretto">
            <h3>Ristretto</h3>
            <p>A short, concentrated espresso shot with intense flavor and aroma.</p>
            <div class="menu-footer">
                <span class="price">Rp 24.000</span>
                <button class="btn-order-now">Order now</button>
            </div>
        </div>
        <div class="menu-card">
            <img src="images/beans roasted.png" alt="Beans Roasted">
            <h3>Roasted Beans</h3>
            <p>Premium hand-selected beans roasted to perfection for the best brew.</p>
            <div class="menu-footer">
                <span class="price">Rp 45.000</span>
                <button class="btn-order-now">Order now</button>
            </div>
        </div>
        <div class="menu-card">
            <img src="images/caramel.png" alt="Caramel Macchiato">
            <h3>Caramel Macchiato</h3>
            <p>Vanilla-flavored drink with espresso poured over steamed milk and caramel.</p>
            <div class="menu-footer">
                <span class="price">Rp 33.000</span>
                <button class="btn-order-now">Order now</button>
            </div>
        </div>
    </div>
</section>`;