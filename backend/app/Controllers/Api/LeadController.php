<?php

namespace App\Controllers\Api;

use App\Controllers\BaseController;
use CodeIgniter\HTTP\ResponseInterface;

class LeadController extends BaseController
{
    use \CodeIgniter\API\ResponseTrait;

    public function index()
    {
        $db = \Config\Database::connect();
        $builder = $db->table('leads');
        $leads = $builder->get()->getResult();

        return $this->respond([
            'status' => 200,
            'data' => $leads
        ]);
    }

    public function show($id = null)
    {
        $db = \Config\Database::connect();
        $builder = $db->table('leads');
        $lead = $builder->where('id', $id)->get()->getRow();

        if (!$lead)
            return $this->failNotFound('Lead not found');

        return $this->respond([
            'status' => 200,
            'data' => $lead
        ]);
    }
}
