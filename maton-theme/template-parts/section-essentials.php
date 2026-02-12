<?php
/**
 * Template Part: Pairing / Essentials Section
 *
 * Two-column grid for complementary products (Latte Mix, Cake Powder).
 *
 * @package MATON
 * @since   1.0.0
 */

if (!defined('ABSPATH')) {
    exit;
}
?>

<!-- ========================================
     6. ESSENTIALS / PAIRING
     ======================================== -->
<section class="essentials" id="essentials">
    <div class="container">

        <div class="essentials__header reveal">
            <span class="section-label section-label--centered">
                <?php esc_html_e('Pairing', 'maton'); ?>
            </span>
            <h2 class="section-title">
                <?php echo wp_kses_post(__('Matcha Pairing<br/>Essentials', 'maton')); ?>
            </h2>
        </div>

        <div class="essentials__grid stagger-children reveal">
            <div class="essential-card" id="product-latte-mix">
                <div class="essential-card__img">
                    <img src="https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=800&h=600&fit=crop&q=80"
                        alt="<?php esc_attr_e('Matcha latte being prepared', 'maton'); ?>" />
                </div>
                <div class="essential-card__body">
                    <div>
                        <h3>
                            <?php esc_html_e('Matcha Latte Mix', 'maton'); ?>
                        </h3>
                        <p>
                            <?php esc_html_e('Pre-blended with oat milk powder', 'maton'); ?>
                        </p>
                    </div>
                    <span class="essential-card__price">$19</span>
                </div>
            </div>
            <div class="essential-card" id="product-cake-powder">
                <div class="essential-card__img">
                    <img src="https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=800&h=600&fit=crop&q=80"
                        alt="<?php esc_attr_e('Matcha cake powder for baking', 'maton'); ?>" />
                </div>
                <div class="essential-card__body">
                    <div>
                        <h3>
                            <?php esc_html_e('Matcha Cake Powder', 'maton'); ?>
                        </h3>
                        <p>
                            <?php esc_html_e('Culinary blend for baking perfection', 'maton'); ?>
                        </p>
                    </div>
                    <span class="essential-card__price">$15</span>
                </div>
            </div>
        </div>

    </div>
</section>