<?php

namespace App\Controllers\Api;

use App\Controllers\BaseController;
use CodeIgniter\HTTP\ResponseInterface;

class GalleryController extends BaseController
{
    use \CodeIgniter\API\ResponseTrait;

    public function index()
    {
        $db = \Config\Database::connect();
        $builder = $db->table('gallery');
        $galleries = $builder->get()->getResult();

        foreach ($galleries as &$gallery) {
            $gallery->images = json_decode($gallery->images);
        }

        return $this->respond([
            'status' => 200,
            'data' => $galleries
        ]);
    }

    public function show($id = null)
    {
        $db = \Config\Database::connect();
        $builder = $db->table('gallery');
        $gallery = $builder->where('id', $id)->get()->getRow();

        if (!$gallery)
            return $this->failNotFound('Gallery not found');

        $gallery->images = json_decode($gallery->images);

        return $this->respond([
            'status' => 200,
            'data' => $gallery
        ]);
    }
}
