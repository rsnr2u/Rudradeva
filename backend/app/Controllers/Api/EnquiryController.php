<?php

namespace App\Controllers\Api;

use App\Controllers\BaseController;
use CodeIgniter\HTTP\ResponseInterface;

class EnquiryController extends BaseController
{
    use \CodeIgniter\API\ResponseTrait;

    public function index()
    {
        $db = \Config\Database::connect();
        $builder = $db->table('enquiries');
        $enquiries = $builder->get()->getResult();

        return $this->respond([
            'status' => 200,
            'data' => $enquiries
        ]);
    }

    public function show($id = null)
    {
        $db = \Config\Database::connect();
        $builder = $db->table('enquiries');
        $enquiry = $builder->where('id', $id)->get()->getRow();

        if (!$enquiry)
            return $this->failNotFound('Enquiry not found');

        return $this->respond([
            'status' => 200,
            'data' => $enquiry
        ]);
    }
}
