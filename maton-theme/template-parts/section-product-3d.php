<?php
/**
 * Template Part: 3D Product Viewer Section
 *
 * @package MATON
 * @since   1.0.0
 */

if (!defined('ABSPATH')) {
    exit;
}
?>

<section class="product-3d-section" id="product-3d">
    <div class="product-3d__container container">

        <div class="product-3d__content">
            <span class="section-label">
                <?php esc_html_e('Experience', 'maton'); ?>
            </span>
            <h2 class="section-title">
                <?php esc_html_e('Pure Ceremonial Grade', 'maton'); ?>
            </h2>
            <p class="section-desc">
                <?php esc_html_e('Explore our signature tin. Air-tight, light-proof, and designed to keep your matcha at peak freshness for months.', 'maton'); ?>
            </p>

            <div class="product-3d__controls">
                <button class="btn btn--outline" id="rotate-left">
                    <?php esc_html_e('Rotate Left', 'maton'); ?>
                </button>
                <button class="btn btn--outline" id="rotate-right">
                    <?php esc_html_e('Rotate Right', 'maton'); ?>
                </button>
            </div>
        </div>

        <div class="product-3d__viewer" id="matcha-3d-canvas-container">
            <!-- Canvas will be injected here by Three.js -->
            <div class="product-3d__loading">
                <span>
                    <?php esc_html_e('Loading 3D Model...', 'maton'); ?>
                </span>
            </div>
        </div>

    </div>
</section>