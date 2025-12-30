<?php

namespace App\Database\Migrations;

use CodeIgniter\Database\Migration;

class CreateAllTables extends Migration
{
    public function up()
    {
        // Users & Agents
        $this->forge->addField([
            'id' => ['type' => 'VARCHAR', 'constraint' => '50'],
            'name' => ['type' => 'VARCHAR', 'constraint' => '255'],
            'email' => ['type' => 'VARCHAR', 'constraint' => '255'],
            'phone' => ['type' => 'VARCHAR', 'constraint' => '20'],
            'role' => ['type' => 'ENUM', 'constraint' => ['admin', 'agent'], 'default' => 'agent'],
            'password' => ['type' => 'VARCHAR', 'constraint' => '255'],
            'status' => ['type' => 'VARCHAR', 'constraint' => '20', 'default' => 'active'],
            'joinDate' => ['type' => 'DATE', 'null' => true],
            'avatar' => ['type' => 'VARCHAR', 'constraint' => '255', 'null' => true],
            'agentCode' => ['type' => 'VARCHAR', 'constraint' => '50', 'null' => true],
            'totalReferrals' => ['type' => 'INT', 'constraint' => 11, 'default' => 0],
            'totalCommission' => ['type' => 'DECIMAL', 'constraint' => '15,2', 'default' => 0],
            'pendingCommission' => ['type' => 'DECIMAL', 'constraint' => '15,2', 'default' => 0],
            'paidCommission' => ['type' => 'DECIMAL', 'constraint' => '15,2', 'default' => 0],
            'territory' => ['type' => 'VARCHAR', 'constraint' => '255', 'null' => true],
            'totalSales' => ['type' => 'DECIMAL', 'constraint' => '15,2', 'default' => 0],
            'commission_rate' => ['type' => 'VARCHAR', 'constraint' => '10', 'null' => true],
        ]);
        $this->forge->addKey('id', true);
        $this->forge->createTable('users');

        // Referrals
        $this->forge->addField([
            'id' => ['type' => 'VARCHAR', 'constraint' => '50'],
            'agentId' => ['type' => 'VARCHAR', 'constraint' => '50'],
            'agentName' => ['type' => 'VARCHAR', 'constraint' => '255'],
            'customerName' => ['type' => 'VARCHAR', 'constraint' => '255'],
            'customerEmail' => ['type' => 'VARCHAR', 'constraint' => '255'],
            'customerPhone' => ['type' => 'VARCHAR', 'constraint' => '20'],
            'projectId' => ['type' => 'VARCHAR', 'constraint' => '50'],
            'projectName' => ['type' => 'VARCHAR', 'constraint' => '255'],
            'plotSize' => ['type' => 'VARCHAR', 'constraint' => '50'],
            'investment' => ['type' => 'DECIMAL', 'constraint' => '15,2'],
            'commission' => ['type' => 'DECIMAL', 'constraint' => '15,2'],
            'commissionStatus' => ['type' => 'ENUM', 'constraint' => ['pending', 'approved', 'paid']],
            'date' => ['type' => 'DATE'],
            'status' => ['type' => 'VARCHAR', 'constraint' => '50'],
        ]);
        $this->forge->addKey('id', true);
        $this->forge->createTable('referrals');

        // Leads
        $this->forge->addField([
            'id' => ['type' => 'VARCHAR', 'constraint' => '50'],
            'agentId' => ['type' => 'VARCHAR', 'constraint' => '50', 'null' => true],
            'name' => ['type' => 'VARCHAR', 'constraint' => '255'],
            'email' => ['type' => 'VARCHAR', 'constraint' => '255'],
            'phone' => ['type' => 'VARCHAR', 'constraint' => '20'],
            'projectInterest' => ['type' => 'VARCHAR', 'constraint' => '255'],
            'budget' => ['type' => 'VARCHAR', 'constraint' => '50'],
            'source' => ['type' => 'VARCHAR', 'constraint' => '50'],
            'status' => ['type' => 'ENUM', 'constraint' => ['new', 'contacted', 'qualified', 'converted', 'lost']],
            'notes' => ['type' => 'TEXT', 'null' => true],
            'createdDate' => ['type' => 'DATE'],
            'lastContactDate' => ['type' => 'DATE', 'null' => true],
        ]);
        $this->forge->addKey('id', true);
        $this->forge->createTable('leads');

        // Commissions
        $this->forge->addField([
            'id' => ['type' => 'VARCHAR', 'constraint' => '50'],
            'agentId' => ['type' => 'VARCHAR', 'constraint' => '50'],
            'agentName' => ['type' => 'VARCHAR', 'constraint' => '255'],
            'referralId' => ['type' => 'VARCHAR', 'constraint' => '50'],
            'amount' => ['type' => 'DECIMAL', 'constraint' => '15,2'],
            'status' => ['type' => 'ENUM', 'constraint' => ['pending', 'approved', 'paid']],
            'approvedDate' => ['type' => 'DATE', 'null' => true],
            'paidDate' => ['type' => 'DATE', 'null' => true],
            'paymentMode' => ['type' => 'VARCHAR', 'constraint' => '50', 'null' => true],
            'transactionId' => ['type' => 'VARCHAR', 'constraint' => '100', 'null' => true],
        ]);
        $this->forge->addKey('id', true);
        $this->forge->createTable('commissions');

        // Testimonials
        $this->forge->addField([
            'id' => ['type' => 'VARCHAR', 'constraint' => '50'],
            'name' => ['type' => 'VARCHAR', 'constraint' => '255'],
            'role' => ['type' => 'VARCHAR', 'constraint' => '100'],
            'location' => ['type' => 'VARCHAR', 'constraint' => '255'],
            'image' => ['type' => 'VARCHAR', 'constraint' => '255'],
            'rating' => ['type' => 'INT', 'constraint' => 1],
            'content' => ['type' => 'TEXT'],
        ]);
        $this->forge->addKey('id', true);
        $this->forge->createTable('testimonials');

        // Gallery
        $this->forge->addField([
            'id' => ['type' => 'VARCHAR', 'constraint' => '50'],
            'title' => ['type' => 'VARCHAR', 'constraint' => '255'],
            'description' => ['type' => 'TEXT'],
            'location' => ['type' => 'VARCHAR', 'constraint' => '255'],
            'date' => ['type' => 'VARCHAR', 'constraint' => '50'],
            'coverImage' => ['type' => 'VARCHAR', 'constraint' => '255'],
            'images' => ['type' => 'TEXT'], // JSON string
        ]);
        $this->forge->addKey('id', true);
        $this->forge->createTable('gallery');

        // Blog
        $this->forge->addField([
            'id' => ['type' => 'VARCHAR', 'constraint' => '50'],
            'title' => ['type' => 'VARCHAR', 'constraint' => '255'],
            'excerpt' => ['type' => 'TEXT'],
            'content' => ['type' => 'TEXT'],
            'image' => ['type' => 'VARCHAR', 'constraint' => '255'],
            'author' => ['type' => 'VARCHAR', 'constraint' => '255'],
            'category' => ['type' => 'VARCHAR', 'constraint' => '100'],
            'readTime' => ['type' => 'VARCHAR', 'constraint' => '50'],
            'createdAt' => ['type' => 'DATETIME'],
            'updatedAt' => ['type' => 'DATETIME'],
        ]);
        $this->forge->addKey('id', true);
        $this->forge->createTable('blogs');

        // Banners
        $this->forge->addField([
            'id' => ['type' => 'VARCHAR', 'constraint' => '50'],
            'title' => ['type' => 'VARCHAR', 'constraint' => '255'],
            'subtitle' => ['type' => 'VARCHAR', 'constraint' => '255'],
            'image' => ['type' => 'VARCHAR', 'constraint' => '255'],
        ]);
        $this->forge->addKey('id', true);
        $this->forge->createTable('banner_slides');

        // Channel Partners
        $this->forge->addField([
            'id' => ['type' => 'VARCHAR', 'constraint' => '50'],
            'name' => ['type' => 'VARCHAR', 'constraint' => '255'],
            'email' => ['type' => 'VARCHAR', 'constraint' => '255'],
            'phone' => ['type' => 'VARCHAR', 'constraint' => '20'],
            'location' => ['type' => 'VARCHAR', 'constraint' => '255'],
            'commission' => ['type' => 'VARCHAR', 'constraint' => '10'],
            'totalDeals' => ['type' => 'INT', 'constraint' => 11, 'default' => 0],
            'status' => ['type' => 'ENUM', 'constraint' => ['Active', 'Pending', 'Inactive']],
            'joinDate' => ['type' => 'DATE'],
        ]);
        $this->forge->addKey('id', true);
        $this->forge->createTable('channel_partners');

        // Enquiries
        $this->forge->addField([
            'id' => ['type' => 'VARCHAR', 'constraint' => '50'],
            'name' => ['type' => 'VARCHAR', 'constraint' => '255'],
            'email' => ['type' => 'VARCHAR', 'constraint' => '255'],
            'phone' => ['type' => 'VARCHAR', 'constraint' => '20'],
            'interestedIn' => ['type' => 'VARCHAR', 'constraint' => '255'],
            'message' => ['type' => 'TEXT'],
            'status' => ['type' => 'ENUM', 'constraint' => ['New', 'In Progress', 'Converted', 'Closed']],
            'date' => ['type' => 'DATE'],
        ]);
        $this->forge->addKey('id', true);
        $this->forge->createTable('enquiries');

        // Landing Pages
        $this->forge->addField([
            'id' => ['type' => 'VARCHAR', 'constraint' => '50'],
            'title' => ['type' => 'VARCHAR', 'constraint' => '255'],
            'urlSlug' => ['type' => 'VARCHAR', 'constraint' => '255'],
            'status' => ['type' => 'VARCHAR', 'constraint' => '50'],
            'bannerImages' => ['type' => 'TEXT'], // JSON
            'bannerTitle' => ['type' => 'VARCHAR', 'constraint' => '255'],
            'bannerSubtitle' => ['type' => 'VARCHAR', 'constraint' => '255'],
            'bannerCTA' => ['type' => 'VARCHAR', 'constraint' => '100'],
            'bannerCTALink' => ['type' => 'VARCHAR', 'constraint' => '255'],
            'sections' => ['type' => 'TEXT'], // JSON
            'seo' => ['type' => 'TEXT'], // JSON
            'createdAt' => ['type' => 'DATETIME'],
            'updatedAt' => ['type' => 'DATETIME'],
        ]);
        $this->forge->addKey('id', true);
        $this->forge->createTable('landing_pages');

    }

    public function down()
    {
        $this->forge->dropTable('users');
        $this->forge->dropTable('referrals');
        $this->forge->dropTable('leads');
        $this->forge->dropTable('commissions');
        $this->forge->dropTable('testimonials');
        $this->forge->dropTable('gallery');
        $this->forge->dropTable('blogs');
        $this->forge->dropTable('banner_slides');
        $this->forge->dropTable('channel_partners');
        $this->forge->dropTable('enquiries');
        $this->forge->dropTable('landing_pages');
    }
}
