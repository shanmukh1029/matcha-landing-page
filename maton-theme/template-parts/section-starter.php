<?php
/**
 * Template Part: Starter Kit Section
 *
 * Product starter kit showcase with callouts and item list.
 *
 * @package MATON
 * @since   1.0.0
 */

if (!defined('ABSPATH')) {
    exit;
}
?>

<!-- ========================================
     3. STARTER KIT SECTION
     ======================================== -->
<section class="starter-section" id="starter">
    <div class="container">
        <div class="starter__grid">

            <div class="starter__image-wrap reveal-left">
                <img src="<?php echo esc_url(maton_image('starter-kit.png')); ?>"
                    alt="<?php esc_attr_e('Matcha starter kit with ceramic mug, bamboo whisk, and matcha powder', 'maton'); ?>"
                    loading="lazy" width="600" height="500" />
                <div class="starter__price">$25<span>
                        <?php esc_html_e('Starter Kit', 'maton'); ?>
                    </span></div>
                <div class="starter__callout">
                    <div class="starter__callout-dot"></div>
                </div>
                <div class="starter__callout">
                    <div class="starter__callout-dot"></div>
                    <span class="starter__callout-label">
                        <?php esc_html_e('Ceramic Mug', 'maton'); ?>
                    </span>
                </div>
                <div class="starter__callout">
                    <div class="starter__callout-dot"></div>
                    <span class="starter__callout-label">
                        <?php esc_html_e('Bamboo Whisk', 'maton'); ?>
                    </span>
                </div>
                <div class="starter__callout">
                    <div class="starter__callout-dot"></div>
                    <span class="starter__callout-label">
                        <?php esc_html_e('Matcha Powder', 'maton'); ?>
                    </span>
                </div>
            </div>

            <div class="starter__content reveal-right">
                <span class="section-label">
                    <?php esc_html_e('Starter Kit', 'maton'); ?>
                </span>
                <h2 class="section-title">
                    <?php echo wp_kses_post(__('Everything You Need<br/>to Get Started', 'maton')); ?>
                </h2>
                <p class="section-desc">
                    <?php esc_html_e('Our curated starter kit includes premium tools handpicked to deliver an authentic matcha experience from day one. Each item is crafted for durability and beauty.', 'maton'); ?>
                </p>
                <div class="starter__items stagger-children">
                    <div class="starter__item">
                        <div class="starter__item-icon">🍵</div>
                        <div class="starter__item-info">
                            <h4>
                                <?php esc_html_e('Ceramic Matcha Bowl', 'maton'); ?>
                            </h4>
                            <p>
                                <?php esc_html_e('Hand-glazed, wide-brim design for perfect whisking', 'maton'); ?>
                            </p>
                        </div>
                    </div>
                    <div class="starter__item">
                        <div class="starter__item-icon">🎋</div>
                        <div class="starter__item-info">
                            <h4>
                                <?php esc_html_e('Bamboo Chasen Whisk', 'maton'); ?>
                            </h4>
                            <p>
                                <?php esc_html_e('100-prong whisk for silky, frothy matcha every time', 'maton'); ?>
                            </p>
                        </div>
                    </div>
                    <div class="starter__item">
                        <div class="starter__item-icon">🍃</div>
                        <div class="starter__item-info">
                            <h4>
                                <?php esc_html_e('Ceremonial Grade Powder', 'maton'); ?>
                            </h4>
                            <p>
                                <?php esc_html_e('30g of stone-ground matcha from Uji, Kyoto', 'maton'); ?>
                            </p>
                        </div>
                    </div>
                    <div class="starter__item">
                        <div class="starter__item-icon">🥄</div>
                        <div class="starter__item-info">
                            <h4>
                                <?php esc_html_e('Bamboo Scoop (Chashaku)', 'maton'); ?>
                            </h4>
                            <p>
                                <?php esc_html_e('Traditional measuring scoop for the perfect serving', 'maton'); ?>
                            </p>
                        </div>
                    </div>
                </div>
                <a href="#products" class="btn btn--dark btn--lg starter__cta-btn" id="starter-cta">
                    <?php esc_html_e('Get Your Kit', 'maton'); ?>
                    <span class="arrow">→</span>
                </a>
            </div>

        </div>
    </div>
</section>