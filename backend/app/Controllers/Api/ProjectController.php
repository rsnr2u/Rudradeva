<?php

namespace App\Controllers\Api;

use App\Controllers\BaseController;
use CodeIgniter\API\ResponseTrait;

class ProjectController extends BaseController
{
    use ResponseTrait;

    public function index()
    {
        $db = \Config\Database::connect();
        $builder = $db->table('projects');
        $projects = $builder->get()->getResult();

        return $this->respond([
            'status' => 200,
            'data' => $projects
        ]);
    }

    public function show($id = null)
    {
        $db = \Config\Database::connect();
        $builder = $db->table('projects');
        $project = $builder->where('id', $id)->get()->getRow();

        if (!$project)
            return $this->failNotFound('Project not found');

        return $this->respond([
            'status' => 200,
            'data' => $project
        ]);
    }
}
