<?php

use CodeIgniter\Router\RouteCollection;

/**
 * @var RouteCollection $routes
 */
$routes->get('/', 'Home::index');

$routes->group('api', function ($routes) {
    $routes->resource('projects', ['controller' => 'Api\ProjectController']);
    $routes->resource('users', ['controller' => 'Api\UserController']);
    $routes->resource('referrals', ['controller' => 'Api\ReferralController']);
    $routes->resource('leads', ['controller' => 'Api\LeadController']);
    $routes->resource('commissions', ['controller' => 'Api\CommissionController']);
    $routes->resource('testimonials', ['controller' => 'Api\TestimonialController']);
    $routes->resource('gallery', ['controller' => 'Api\GalleryController']);
    $routes->resource('blogs', ['controller' => 'Api\BlogController']);
    $routes->resource('banners', ['controller' => 'Api\BannerController']);
    $routes->resource('partners', ['controller' => 'Api\PartnerController']);
    $routes->resource('enquiries', ['controller' => 'Api\EnquiryController']);
    $routes->resource('landing-pages', ['controller' => 'Api\LandingPageController']);
});
