<?php
/**
 * MATON Theme — functions.php
 *
 * Core theme setup: menus, asset enqueueing, theme supports,
 * widget areas, and Elementor compatibility.
 *
 * @package MATON
 * @since   1.0.0
 */

if (!defined('ABSPATH')) {
    exit; // Silence is golden.
}

// ──────────────────────────────────────────
// Constants
// ──────────────────────────────────────────
define('MATON_VERSION', '1.0.0');
define('MATON_DIR', get_template_directory());
define('MATON_URI', get_template_directory_uri());

// ──────────────────────────────────────────
// Theme Setup
// ──────────────────────────────────────────
function maton_theme_setup()
{
    // Page title management
    add_theme_support('title-tag');

    // Featured images
    add_theme_support('post-thumbnails');

    // HTML5 markup
    add_theme_support('html5', array(
        'search-form',
        'comment-form',
        'comment-list',
        'gallery',
        'caption',
        'style',
        'script',
    ));

    // Custom logo
    add_theme_support('custom-logo', array(
        'height' => 60,
        'width' => 200,
        'flex-height' => true,
        'flex-width' => true,
    ));

    // WooCommerce support (for potential e-commerce)
    add_theme_support('woocommerce');

    // Responsive embeds
    add_theme_support('responsive-embeds');

    // Block editor wide alignment
    add_theme_support('align-wide');

    // Register navigation menus
    register_nav_menus(array(
        'primary' => __('Primary Navigation', 'maton'),
        'footer' => __('Footer Navigation', 'maton'),
        'mobile' => __('Mobile Navigation', 'maton'),
    ));
}
add_action('after_setup_theme', 'maton_theme_setup');

// ──────────────────────────────────────────
// Enqueue Styles & Scripts
// ──────────────────────────────────────────
function maton_enqueue_assets()
{
    // ── Google Fonts ──
    wp_enqueue_style(
        'maton-google-fonts',
        'https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Inter:wght@300;400;500;600;700&display=swap',
        array(),
        null // No version for external
    );

    // ── Main theme stylesheet ──
    wp_enqueue_style(
        'maton-main-style',
        MATON_URI . '/assets/css/main.css',
        array('maton-google-fonts'),
        MATON_VERSION
    );

    // ── Matcha sequence styles ──
    wp_enqueue_style(
        'maton-sequence-style',
        MATON_URI . '/assets/css/matcha-sequence.css',
        array('maton-main-style'),
        MATON_VERSION
    );

    // ── Animations stylesheet ──
    wp_enqueue_style(
        'maton-animations-style',
        MATON_URI . '/assets/css/animations.css',
        array('maton-main-style'),
        MATON_VERSION
    );

    // ── Responsive stylesheet ──
    wp_enqueue_style(
        'maton-responsive-style',
        MATON_URI . '/assets/css/responsive.css',
        array('maton-main-style'),
        MATON_VERSION
    );

    // ── Main theme JavaScript ──
    wp_enqueue_script(
        'maton-main-script',
        MATON_URI . '/assets/js/main.js',
        array(),
        MATON_VERSION,
        true // Load in footer
    );

    // ── Matcha scroll sequence ──
    wp_enqueue_script(
        'maton-sequence-script',
        MATON_URI . '/assets/js/matcha-sequence.js',
        array(),
        MATON_VERSION,
        true
    );


    // ── PREMIUM ADDITIONS (Lenis & GSAP) ──
    wp_enqueue_script(
        'lenis-script',
        'https://cdn.jsdelivr.net/gh/studio-freight/lenis@1.0.29/bundled/lenis.min.js',
        array(),
        '1.0.29',
        true
    );

    wp_enqueue_script(
        'gsap-script',
        'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js',
        array(),
        '3.12.2',
        true
    );

    wp_enqueue_script(
        'three-js',
        'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js',
        array(),
        '0.128.0',
        true
    );

    wp_enqueue_script(
        'barba-js',
        'https://unpkg.com/@barba/core',
        array(),
        '2.9.7',
        true
    );

    wp_enqueue_script(
        'gsap-scrolltrigger',
        'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/ScrollTrigger.min.js',
        array('gsap-script'),
        '3.12.2',
        true
    );

    wp_enqueue_script(
        'maton-3d-script',
        MATON_URI . '/assets/js/maton-3d.js',
        array('three-js', 'gsap-script', 'gsap-scrolltrigger', 'barba-js'),
        MATON_VERSION,
        true
    );

    wp_enqueue_script(
        'maton-premium-script',
        MATON_URI . '/assets/js/maton-premium.js',
        array('lenis-script', 'gsap-script', 'gsap-scrolltrigger', 'barba-js'),
        MATON_VERSION,
        true
    );

    // Pass the theme URI to JS so image paths resolve correctly
    wp_localize_script('maton-sequence-script', 'matonData', array(
        'themeUrl' => MATON_URI,
        'ajaxUrl' => admin_url('admin-ajax.php'),
        'nonce' => wp_create_nonce('maton_nonce'),
    ));
}
add_action('wp_enqueue_scripts', 'maton_enqueue_assets');

// ──────────────────────────────────────────
// Widget Areas
// ──────────────────────────────────────────
function maton_widgets_init()
{
    register_sidebar(array(
        'name' => __('Footer Widget Area', 'maton'),
        'id' => 'footer-widgets',
        'description' => __('Widgets in the footer area', 'maton'),
        'before_widget' => '<div id="%1$s" class="widget %2$s">',
        'after_widget' => '</div>',
        'before_title' => '<h4 class="widget-title">',
        'after_title' => '</h4>',
    ));
}
add_action('widgets_init', 'maton_widgets_init');

// ──────────────────────────────────────────
// Elementor Compatibility
// ──────────────────────────────────────────

/**
 * Prevent Elementor from overriding theme fonts and colors
 * unless the user explicitly opts in.
 */
function maton_elementor_compat()
{
    // Register Elementor locations for theme builder
    if (function_exists('elementor_theme_do_location')) {
        add_theme_support('elementor');
    }
}
add_action('after_setup_theme', 'maton_elementor_compat');

/**
 * Register Elementor theme locations so Elementor Pro
 * can swap header/footer/content via Theme Builder.
 */
function maton_register_elementor_locations($elementor_theme_manager)
{
    $elementor_theme_manager->register_all_core_location();
}
add_action('elementor/theme/register_locations', 'maton_register_elementor_locations');

/**
 * Reduce Elementor CSS specificity conflicts:
 * load Elementor styles AFTER our theme styles.
 */
function maton_elementor_style_priority()
{
    if (defined('ELEMENTOR_VERSION')) {
        // Bump our styles to load after Elementor's global
        remove_action('wp_enqueue_scripts', 'maton_enqueue_assets', 10);
        add_action('wp_enqueue_scripts', 'maton_enqueue_assets', 20);
    }
}
add_action('init', 'maton_elementor_style_priority');

// ──────────────────────────────────────────
// Utility Helpers
// ──────────────────────────────────────────

/**
 * Get the path to a theme image asset.
 */
function maton_image($filename)
{
    return MATON_URI . '/assets/images/' . $filename;
}

/**
 * Add body classes for page-specific styling.
 */
function maton_body_classes($classes)
{
    if (is_front_page()) {
        $classes[] = 'maton-front-page';
    }
    return $classes;
}
add_filter('body_class', 'maton_body_classes');

/**
 * Disable Gutenberg default block styles on front end
 * to prevent conflicts with our layouts.
 */
function maton_disable_block_styles()
{
    wp_dequeue_style('wp-block-library');
    wp_dequeue_style('wp-block-library-theme');
    wp_dequeue_style('wc-blocks-style');
}
add_action('wp_enqueue_scripts', 'maton_disable_block_styles', 100);
