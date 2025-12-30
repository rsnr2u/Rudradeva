<?php

namespace App\Controllers\Api;

use App\Controllers\BaseController;
use CodeIgniter\HTTP\ResponseInterface;

class TestimonialController extends BaseController
{
    use \CodeIgniter\API\ResponseTrait;

    public function index()
    {
        $db = \Config\Database::connect();
        $builder = $db->table('testimonials');
        $testimonials = $builder->get()->getResult();

        return $this->respond([
            'status' => 200,
            'data' => $testimonials
        ]);
    }

    public function show($id = null)
    {
        $db = \Config\Database::connect();
        $builder = $db->table('testimonials');
        $testimonial = $builder->where('id', $id)->get()->getRow();

        if (!$testimonial)
            return $this->failNotFound('Testimonial not found');

        return $this->respond([
            'status' => 200,
            'data' => $testimonial
        ]);
    }
}
