<?php
/**
 * Template Part: Slide-out Cart Drawer
 *
 * @package MATON
 * @since   1.0.0
 */

if (!defined('ABSPATH')) {
    exit;
}
?>

<div class="cart-drawer" id="cart-drawer" aria-hidden="true" role="dialog" aria-modal="true"
    aria-labelledby="cart-title">
    <div class="cart-drawer__overlay" id="cart-overlay"></div>

    <div class="cart-drawer__panel">
        <div class="cart-drawer__header">
            <h2 id="cart-title">
                <?php esc_html_e('Your Cart', 'maton'); ?> <span class="cart-count">(2)</span>
            </h2>
            <button class="cart-drawer__close" id="cart-close" aria-label="<?php esc_attr_e('Close Cart', 'maton'); ?>">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
                    stroke-linecap="round" stroke-linejoin="round">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
            </button>
        </div>

        <div class="cart-drawer__content">
            <!-- Mock Items -->
            <div class="cart-item">
                <div class="cart-item__image">
                    <img src="<?php echo esc_url(maton_image('hero-matcha-bowl.png')); ?>" alt="Ceremonial Matcha"
                        width="80" height="80">
                </div>
                <div class="cart-item__details">
                    <h3 class="cart-item__title">
                        <?php esc_html_e('Ceremonial Grade Matcha', 'maton'); ?>
                    </h3>
                    <p class="cart-item__variant">
                        <?php esc_html_e('30g Tin', 'maton'); ?>
                    </p>
                    <div class="cart-item__actions">
                        <div class="cart-item__qty">
                            <button class="qty-btn" aria-label="Decrease quantity">-</button>
                            <span class="qty-val">1</span>
                            <button class="qty-btn" aria-label="Increase quantity">+</button>
                        </div>
                        <span class="cart-item__price">$42.00</span>
                    </div>
                </div>
                <button class="cart-item__remove" aria-label="Remove item">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <polyline points="3 6 5 6 21 6"></polyline>
                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                    </svg>
                </button>
            </div>

            <div class="cart-item">
                <div class="cart-item__image">
                    <img src="https://images.unsplash.com/photo-1563822249366-3efb23b8e0c9?w=200&h=200&fit=crop&q=80"
                        alt="Bamboo Whisk" width="80" height="80">
                </div>
                <div class="cart-item__details">
                    <h3 class="cart-item__title">
                        <?php esc_html_e('Bamboo Whisk', 'maton'); ?>
                    </h3>
                    <p class="cart-item__variant">
                        <?php esc_html_e('100-prong', 'maton'); ?>
                    </p>
                    <div class="cart-item__actions">
                        <div class="cart-item__qty">
                            <button class="qty-btn" aria-label="Decrease quantity">-</button>
                            <span class="qty-val">1</span>
                            <button class="qty-btn" aria-label="Increase quantity">+</button>
                        </div>
                        <span class="cart-item__price">$16.00</span>
                    </div>
                </div>
                <button class="cart-item__remove" aria-label="Remove item">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <polyline points="3 6 5 6 21 6"></polyline>
                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                    </svg>
                </button>
            </div>

            <!-- Empty State (Hidden via CSS initially) -->
            <div class="cart-empty" style="display:none;">
                <p>
                    <?php esc_html_e('Your cart is empty.', 'maton'); ?>
                </p>
                <a href="#products" class="btn btn--lime btn--sm">
                    <?php esc_html_e('Start Shopping', 'maton'); ?>
                </a>
            </div>
        </div>

        <div class="cart-drawer__footer">
            <div class="cart-drawer__subtotal">
                <span>
                    <?php esc_html_e('Subtotal', 'maton'); ?>
                </span>
                <span class="price">$58.00</span>
            </div>
            <p class="cart-drawer__note">
                <?php esc_html_e('Shipping & taxes calculated at checkout.', 'maton'); ?>
            </p>
            <a href="#" class="btn btn--dark btn--full" id="checkout-btn">
                <?php esc_html_e('Checkout', 'maton'); ?>
                <span class="arrow">→</span>
            </a>
        </div>
    </div>
</div>