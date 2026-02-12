<?php
/**
 * The main template file
 *
 * This is the most generic template file in a WordPress theme
 * and one of the two required files for a theme (the other being style.css).
 *
 * @package MATON
 * @since   1.0.0
 */

get_header();

// Elementor Location: Single
if (!function_exists('elementor_theme_do_location') || !elementor_theme_do_location('single')) {
    ?>
    <main id="main" class="site-main" role="main">

        <?php
        // 1. Hero Section (Scroll-Pinned Animation)
        get_template_part('template-parts/section', 'hero');

        // 2. Starter Kit Section
        get_template_part('template-parts/section', 'starter');

        // 3. Benefits / Wellness Section
        get_template_part('template-parts/section', 'benefits');

        // 3.5. Journey Section (Horizontal Scroll)
        get_template_part('template-parts/section', 'journey');

        // 3.8. 3D Product Viewer (WebGL)
        get_template_part('template-parts/section', 'product-3d');

        // 4. Product Collection Section
        get_template_part('template-parts/section', 'products');

        // 5. Essentials / Pairing Section
        get_template_part('template-parts/section', 'essentials');
        ?>

    </main>
    <?php
}

get_footer();
