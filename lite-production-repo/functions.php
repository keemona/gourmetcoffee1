<?php
/**
 * Gourmet Coffee Theme functions and definitions
 */

function gourmet_coffee_setup() {
    add_theme_support('title-tag');
    add_theme_support('post-thumbnails');
}
add_action('after_setup_theme', 'gourmet_coffee_setup');

function gourmet_coffee_scripts() {
    // Google Fonts
    wp_enqueue_style('gourmet-coffee-fonts', 'https://fonts.googleapis.com/css2?family=Montserrat:wght@400;600;900&family=Playfair+Display:ital,wght@0,700;0,900;1,700&display=swap', array(), null);

    // Main Styles
    wp_enqueue_style('gourmet-coffee-style', get_template_directory_uri() . '/assets/css/style.css', array(), '1.0.0');

    // Component Styles
    wp_enqueue_style('gourmet-coffee-hero', get_template_directory_uri() . '/components/hero/hero.css', array(), '1.0.0');
    wp_enqueue_style('gourmet-coffee-drinks', get_template_directory_uri() . '/components/drinks/drinks.css', array(), '1.0.0');
    wp_enqueue_style('gourmet-coffee-about', get_template_directory_uri() . '/components/about/about.css', array(), '1.0.0');
    wp_enqueue_style('gourmet-coffee-social-proof', get_template_directory_uri() . '/components/social-proof/social-proof.css', array(), '1.0.0');
    wp_enqueue_style('gourmet-coffee-menu', get_template_directory_uri() . '/components/menu/menu.css', array(), '1.0.0');
    wp_enqueue_style('gourmet-coffee-contact', get_template_directory_uri() . '/components/contact/contact.css', array(), '1.0.0');

    // Main Theme Style (meta info)
    wp_enqueue_style('gourmet-coffee-theme-main', get_stylesheet_uri());


    // Main Script
    wp_enqueue_script('gourmet-coffee-main', get_template_directory_uri() . '/assets/js/main.js', array(), '1.0.0', true);

    // Localization for Theme Path
    wp_localize_script('gourmet-coffee-main', 'themeData', array(
        'templateUrl' => get_template_directory_uri()
    ));
}
add_action('wp_enqueue_scripts', 'gourmet_coffee_scripts');
