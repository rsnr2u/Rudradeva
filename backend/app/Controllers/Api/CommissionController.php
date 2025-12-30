<?php

namespace App\Controllers\Api;

use App\Controllers\BaseController;
use CodeIgniter\HTTP\ResponseInterface;

class CommissionController extends BaseController
{
    use \CodeIgniter\API\ResponseTrait;

    public function index()
    {
        $db = \Config\Database::connect();
        $builder = $db->table('commissions');
        $commissions = $builder->get()->getResult();

        return $this->respond([
            'status' => 200,
            'data' => $commissions
        ]);
    }

    public function show($id = null)
    {
        $db = \Config\Database::connect();
        $builder = $db->table('commissions');
        $commission = $builder->where('id', $id)->get()->getRow();

        if (!$commission)
            return $this->failNotFound('Commission not found');

        return $this->respond([
            'status' => 200,
            'data' => $commission
        ]);
    }
}
