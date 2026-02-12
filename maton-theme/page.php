<?php
/**
 * The template for displaying all pages
 *
 * This is the template that displays all pages by default.
 * Please note that this is the WordPress construct of pages
 * and that other 'pages' on your WordPress site may use a
 * different template.
 *
 * @package MATON
 * @since   1.0.0
 */

get_header();

if (!function_exists('elementor_theme_do_location') || !elementor_theme_do_location('single')) {
    ?>

    <main id="primary" class="site-main generic-page" style="padding-top: 140px;">

        <?php
        while (have_posts()):
            the_post();
            ?>

            <article id="post-<?php the_ID(); ?>" <?php post_class(); ?>>
                <header class="entry-header container">
                    <?php the_title('<h1 class="entry-title section-title">', '</h1>'); ?>
                </header>

                <div class="entry-content container" style="margin-top: 40px; max-width: 800px;">
                    <?php
                    the_content();

                    wp_link_pages(array(
                        'before' => '<div class="page-links">' . esc_html__('Pages:', 'maton'),
                        'after' => '</div>',
                    ));
                    ?>
                </div>
            </article>

            <?php
            // If comments are open or we have at least one comment, load up the comment template.
            if (comments_open() || get_comments_number()):
                comments_template();
            endif;

        endwhile; // End of the loop.
        ?>

    </main><!-- #main -->

    <?php
}

get_footer();
