<?php
/**
 * Template Part: Journey Section (Horizontal Scroll)
 *
 * @package MATON
 * @since   1.0.0
 */

if (!defined('ABSPATH')) {
    exit;
}
?>

<section class="journey-section" id="journey">
    <div class="journey__sticky-container">

        <div class="journey__header container">
            <span class="section-label">
                <?php esc_html_e('Process', 'maton'); ?>
            </span>
            <h2 class="section-title">
                <?php esc_html_e('From Uji to Cup', 'maton'); ?>
            </h2>
        </div>

        <div class="journey__track-wrapper">
            <div class="journey__track" id="journey-track">

                <!-- Card 1: Shade Growing -->
                <div class="journey__card">
                    <div class="journey__card-img">
                        <img src="https://images.unsplash.com/photo-1589307774996-fd0090432247?w=800&h=1200&fit=crop"
                            alt="Shade covered tea fields" loading="lazy" width="800" height="1200">
                        <div class="journey__step-number">01</div>
                    </div>
                    <div class="journey__card-content">
                        <h3>
                            <?php esc_html_e('Shade Grown', 'maton'); ?>
                        </h3>
                        <p>
                            <?php esc_html_e('For 3 weeks before harvest, tea plants are shaded to boost chlorophyll and amino acids.', 'maton'); ?>
                        </p>
                    </div>
                </div>

                <!-- Card 2: Hand Picking -->
                <div class="journey__card">
                    <div class="journey__card-img">
                        <img src="https://images.unsplash.com/photo-1597816766029-79ad2c8233b3?w=800&h=1200&fit=crop"
                            alt="Hand picking tea leaves" loading="lazy" width="800" height="1200">
                        <div class="journey__step-number">02</div>
                    </div>
                    <div class="journey__card-content">
                        <h3>
                            <?php esc_html_e('Hand Picked', 'maton'); ?>
                        </h3>
                        <p>
                            <?php esc_html_e('Only the youngest, most tender leaves are selected by hand to ensure sweetness.', 'maton'); ?>
                        </p>
                    </div>
                </div>

                <!-- Card 3: Steaming & Drying -->
                <div class="journey__card">
                    <div class="journey__card-img">
                        <img src="https://images.unsplash.com/photo-1517409162953-ad35aefb74bc?w=800&h=1200&fit=crop"
                            alt="Steaming tea leaves" loading="lazy" width="800" height="1200">
                        <div class="journey__step-number">03</div>
                    </div>
                    <div class="journey__card-content">
                        <h3>
                            <?php esc_html_e('Steaming', 'maton'); ?>
                        </h3>
                        <p>
                            <?php esc_html_e('Leaves are steamed within hours of harvest to halt fermentation and lock in color.', 'maton'); ?>
                        </p>
                    </div>
                </div>

                <!-- Card 4: Stone Grinding -->
                <div class="journey__card">
                    <div class="journey__card-img">
                        <img src="https://images.unsplash.com/photo-1522204523234-8729aa6e3d5f?w=800&h=1200&fit=crop"
                            alt="Granite stone mill" loading="lazy" width="800" height="1200">
                        <div class="journey__step-number">04</div>
                    </div>
                    <div class="journey__card-content">
                        <h3>
                            <?php esc_html_e('Stone Ground', 'maton'); ?>
                        </h3>
                        <p>
                            <?php esc_html_e('Slowly ground by granite wheels into a fine powder—30g takes over an hour to make.', 'maton'); ?>
                        </p>
                    </div>
                </div>

                <!-- Card 5: Whisking -->
                <div class="journey__card">
                    <div class="journey__card-img">
                        <img src="https://images.unsplash.com/photo-1515823064-d6e0c04616a7?w=800&h=1200&fit=crop"
                            alt="Whisking matcha" loading="lazy" width="800" height="1200">
                        <div class="journey__step-number">05</div>
                    </div>
                    <div class="journey__card-content">
                        <h3>
                            <?php esc_html_e('Whisking', 'maton'); ?>
                        </h3>
                        <p>
                            <?php esc_html_e('The final step is yours. Whisk with hot water to create a frothy, jade-green elixir.', 'maton'); ?>
                        </p>
                    </div>
                </div>

            </div>
        </div>
    </div>
</section>