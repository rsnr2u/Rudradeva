<?php

namespace App\Controllers\Api;

use App\Controllers\BaseController;
use CodeIgniter\HTTP\ResponseInterface;

class BlogController extends BaseController
{
    use \CodeIgniter\API\ResponseTrait;

    public function index()
    {
        $db = \Config\Database::connect();
        $builder = $db->table('blogs');
        $blogs = $builder->get()->getResult();

        return $this->respond([
            'status' => 200,
            'data' => $blogs
        ]);
    }

    public function show($id = null)
    {
        $db = \Config\Database::connect();
        $builder = $db->table('blogs');
        $blog = $builder->where('id', $id)->get()->getRow();

        if (!$blog)
            return $this->failNotFound('Blog not found');

        return $this->respond([
            'status' => 200,
            'data' => $blog
        ]);
    }
}
