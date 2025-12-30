<?php

namespace App\Controllers\Api;

use App\Controllers\BaseController;
use CodeIgniter\HTTP\ResponseInterface;

class LandingPageController extends BaseController
{
    use \CodeIgniter\API\ResponseTrait;

    public function index()
    {
        $db = \Config\Database::connect();
        $builder = $db->table('landing_pages');
        $pages = $builder->get()->getResult();

        foreach ($pages as &$page) {
            $page->bannerImages = json_decode($page->bannerImages);
            $page->sections = json_decode($page->sections);
            $page->seo = json_decode($page->seo);
        }

        return $this->respond([
            'status' => 200,
            'data' => $pages
        ]);
    }

    public function show($id = null)
    {
        $db = \Config\Database::connect();
        $builder = $db->table('landing_pages');
        $page = $builder->where('id', $id)->Orwhere('urlSlug', $id)->get()->getRow();

        if (!$page)
            return $this->failNotFound('Landing page not found');

        $page->bannerImages = json_decode($page->bannerImages);
        $page->sections = json_decode($page->sections);
        $page->seo = json_decode($page->seo);

        return $this->respond([
            'status' => 200,
            'data' => $page
        ]);
    }
}
