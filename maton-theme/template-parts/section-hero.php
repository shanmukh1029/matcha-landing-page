<?php
/**
 * Template Part: Hero Section (Full Screen Scroll)
 *
 * @package MATON
 * @since   1.0.0
 */

if (!defined('ABSPATH')) {
    exit;
}
?>

<!-- ========================================
     2. HERO SECTION (Scroll-Pinned Full Screen)
     ======================================== -->
<div class="hero-scroll-wrapper" id="hero-scroll-wrapper">
    <div class="hero-sticky-container">

        <!-- Full-screen Canvas Background -->
        <div class="matcha-seq-fs__container" id="matcha-sequence-fs">
            <canvas id="matcha-canvas-fs"></canvas>
            <div class="matcha-seq__loading" id="matcha-loading">
                <div class="matcha-seq__loading-inner">
                    <div class="matcha-seq__loading-text"><?php esc_html_e('Preparing your ceremony', 'maton'); ?>
                    </div>
                    <div class="matcha-seq__progress-track">
                        <div class="matcha-seq__progress-bar" id="matcha-progress-bar"></div>
                    </div>
                    <div class="matcha-seq__loading-percent" id="matcha-loading-percent">0%</div>
                </div>
            </div>
        </div>

        <!-- Hero Content Overlay -->
        <section class="hero-content-overlay" id="hero">
            <div class="container container--wide h-100">
                <div class="hero-overlay__grid">

                    <!-- Left Column: Text -->
                    <div class="hero-overlay__left reveal-left">
                        <h1 class="hero__headline--japanese"><?php esc_html_e('最高のお茶', 'maton'); ?></h1>
                        <p class="hero__subtext">
                            <?php esc_html_e('Pure, ceremonial grade matcha sourced from the misty highlands of Uji. A daily ritual for clarity and calm.', 'maton'); ?>
                        </p>
                        <a href="#" class="btn btn--lime btn--lg hero__add-btn">
                            <?php esc_html_e('Add to Cart', 'maton'); ?>
                            <span class="arrow">→</span>
                        </a>
                    </div>

                    <!-- Right Column: Scroll Arrow -->
                    <div class="hero-overlay__right reveal-right">
                        <div class="scroll-arrow-container" id="scroll-arrow-btn">
                            <?php
                            $arrow_url = get_template_directory_uri() . '/assets/images/scroll-arrow.png';
                            // Fallback SVG data URI if image doesn't exist (handled by onerror in static, here we use exact path)
                            ?>
                            <img src="<?php echo esc_url($arrow_url); ?>"
                                alt="<?php esc_attr_e('Scroll down', 'maton'); ?>" class="scroll-arrow-img"
                                onerror="this.onerror=null; this.src='data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMjQgMjQiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZD0iTTEyIDV2MTRNMTkgMTdsLTcgNy03LTciIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLXdpZHRoPSIxLjUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPjwvc3ZnPg==';" />
                        </div>
                    </div>

                </div>
            </div>
        </section>

    </div>
</div>