<?php

namespace App\Controllers\Api;

use App\Controllers\BaseController;
use CodeIgniter\HTTP\ResponseInterface;

class BannerController extends BaseController
{
    use \CodeIgniter\API\ResponseTrait;

    public function index()
    {
        $db = \Config\Database::connect();
        $builder = $db->table('banner_slides');
        $banners = $builder->get()->getResult();

        return $this->respond([
            'status' => 200,
            'data' => $banners
        ]);
    }

    public function show($id = null)
    {
        $db = \Config\Database::connect();
        $builder = $db->table('banner_slides');
        $banner = $builder->where('id', $id)->get()->getRow();

        if (!$banner)
            return $this->failNotFound('Banner not found');

        return $this->respond([
            'status' => 200,
            'data' => $banner
        ]);
    }
}
