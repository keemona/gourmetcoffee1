<!DOCTYPE html>
<html <?php language_attributes(); ?>>

<head>
    <meta charset="<?php bloginfo('charset'); ?>">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <?php wp_head(); ?>
</head>

<body <?php body_class(); ?> data-theme="light">
    <?php wp_body_open(); ?>
    <!-- Preloader -->
    <div class="preloader">
        <div class="preloader-content">
            <div class="preloader-logo">GOURMET<span class="accent">COFFEE</span></div>
            <div class="preloader-bar">
                <div class="preloader-progress"></div>
            </div>
        </div>
    </div>

    <!-- Scroll Progress -->
    <div class="scroll-progress-container">
        <div class="scroll-progress-bar"></div>
    </div>


    <!-- Header -->
    <header class="main-header glass sticky">
        <div class="container header-container">
            <a href="<?php echo esc_url(home_url('/')); ?>" class="logo">
                <img src="https://images.unsplash.com/photo-1559496417-e7f25cb247f3?q=80&w=100&auto=format&fit=crop"
                    alt="Logo Icon" class="logo-img"
                    style="width: 30px; height: 30px; margin-right: 10px; vertical-align: middle;">
                <span class="logo-text"><span class="logo-part">GOURMET</span><span
                        class="logo-part accent">COFFEE</span></span>
            </a>
            <nav class="main-nav">
                <ul>
                    <li><a href="<?php echo esc_url(home_url('/#drinks')); ?>">Signature</a></li>
                    <li><a href="<?php echo esc_url(home_url('/#about')); ?>">Our Story</a></li>
                    <li><a href="<?php echo esc_url(home_url('/#menu')); ?>">Menu</a></li>
                    <li><a href="<?php echo esc_url(home_url('/#contact')); ?>">Contact</a></li>
                </ul>
            </nav>
            <div class="header-actions">
                <button id="mobile-menu-toggle" class="btn-mobile-nav" aria-label="Toggle Menu">
                    <span class="hamburger"></span>
                </button>
                <button id="theme-toggle" class="btn-theme" aria-label="Toggle Theme">
                    <span class="mode-icon">🌙</span>
                </button>
                <a href="<?php echo esc_url(home_url('/#menu')); ?>" class="btn btn-primary btn-sm btn-order-cta">Order Online</a>
            </div>
        </div>
    </header>
