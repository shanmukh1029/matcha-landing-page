<?php
/**
 * Template Part: Benefits / Lifestyle Section
 *
 * Wellness tiles, feature columns, and lifestyle imagery.
 *
 * @package MATON
 * @since   1.0.0
 */

if (!defined('ABSPATH')) {
    exit;
}
?>

<!-- ========================================
     4. BENEFITS / LIFESTYLE
     ======================================== -->
<section class="benefits" id="benefits">
    <div class="container">

        <div class="benefits__top">
            <div class="benefits__text reveal-left">
                <span class="section-label">
                    <?php esc_html_e('Wellness', 'maton'); ?>
                </span>
                <h2 class="section-title">
                    <?php echo wp_kses_post(__('Experience Wellness<br/>with Every Sip', 'maton')); ?>
                </h2>
                <p class="section-desc">
                    <?php esc_html_e("Matcha isn't just a beverage — it's a ritual. Packed with antioxidants, amino acids, and natural energy, every cup brings you closer to balance.", 'maton'); ?>
                </p>
            </div>
            <div class="benefits__tiles reveal-right stagger-children">
                <div class="benefits__tile">
                    <img src="<?php echo esc_url(maton_image('lifestyle-antioxidant.png')); ?>"
                        alt="<?php esc_attr_e('Matcha latte held in hands, warm morning light', 'maton'); ?>" />
                    <span class="benefits__tile-label">🛡️
                        <?php esc_html_e('Anti Oxidant', 'maton'); ?>
                    </span>
                </div>
                <div class="benefits__tile">
                    <img src="https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=600&h=600&fit=crop&q=80"
                        alt="<?php esc_attr_e('Peaceful zen matcha moment', 'maton'); ?>" />
                    <span class="benefits__tile-label">🧘
                        <?php esc_html_e('Relax & Focus', 'maton'); ?>
                    </span>
                </div>
            </div>
        </div>

        <div class="benefits__columns stagger-children reveal">
            <div class="benefits__col">
                <div class="benefits__icon">🎨</div>
                <h4>
                    <?php esc_html_e('Rich Flavor & Vibrant Color', 'maton'); ?>
                </h4>
                <p>
                    <?php esc_html_e('Our matcha delivers a naturally sweet umami flavor with a luminous emerald hue — a sign of true quality.', 'maton'); ?>
                </p>
            </div>
            <div class="benefits__col">
                <div class="benefits__icon">🏯</div>
                <h4>
                    <?php esc_html_e('Authentic Japanese Matcha', 'maton'); ?>
                </h4>
                <p>
                    <?php esc_html_e('Sourced directly from family-owned farms in Uji, Kyoto — the birthplace of Japanese matcha tradition.', 'maton'); ?>
                </p>
            </div>
            <div class="benefits__col">
                <div class="benefits__icon">🌱</div>
                <h4>
                    <?php esc_html_e('Health & Sustainability', 'maton'); ?>
                </h4>
                <p>
                    <?php esc_html_e('Organic, shade-grown, and sustainably harvested. Every purchase supports regenerative farming practices.', 'maton'); ?>
                </p>
            </div>
        </div>

    </div>
</section>