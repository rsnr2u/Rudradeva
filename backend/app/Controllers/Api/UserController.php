<?php

namespace App\Controllers\Api;

use App\Controllers\BaseController;
use CodeIgniter\HTTP\ResponseInterface;

class UserController extends BaseController
{
    use \CodeIgniter\API\ResponseTrait;

    public function index()
    {
        $db = \Config\Database::connect();
        $builder = $db->table('users');
        $users = $builder->get()->getResult();

        return $this->respond([
            'status' => 200,
            'data' => $users
        ]);
    }

    public function show($id = null)
    {
        $db = \Config\Database::connect();
        $builder = $db->table('users');
        $user = $builder->where('id', $id)->get()->getRow();

        if (!$user)
            return $this->failNotFound('User not found');

        return $this->respond([
            'status' => 200,
            'data' => $user
        ]);
    }
}
