<?php

namespace App\Controllers\Api;

use App\Controllers\BaseController;
use CodeIgniter\HTTP\ResponseInterface;

class ReferralController extends BaseController
{
    use \CodeIgniter\API\ResponseTrait;

    public function index()
    {
        $db = \Config\Database::connect();
        $builder = $db->table('referrals');
        $referrals = $builder->get()->getResult();

        return $this->respond([
            'status' => 200,
            'data' => $referrals
        ]);
    }

    public function show($id = null)
    {
        $db = \Config\Database::connect();
        $builder = $db->table('referrals');
        $referral = $builder->where('id', $id)->get()->getRow();

        if (!$referral)
            return $this->failNotFound('Referral not found');

        return $this->respond([
            'status' => 200,
            'data' => $referral
        ]);
    }
}
