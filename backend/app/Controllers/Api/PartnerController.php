<?php

namespace App\Controllers\Api;

use App\Controllers\BaseController;
use CodeIgniter\HTTP\ResponseInterface;

class PartnerController extends BaseController
{
    use \CodeIgniter\API\ResponseTrait;

    public function index()
    {
        $db = \Config\Database::connect();
        $builder = $db->table('channel_partners');
        $partners = $builder->get()->getResult();

        return $this->respond([
            'status' => 200,
            'data' => $partners
        ]);
    }

    public function show($id = null)
    {
        $db = \Config\Database::connect();
        $builder = $db->table('channel_partners');
        $partner = $builder->where('id', $id)->get()->getRow();

        if (!$partner)
            return $this->failNotFound('Partner not found');

        return $this->respond([
            'status' => 200,
            'data' => $partner
        ]);
    }
}
