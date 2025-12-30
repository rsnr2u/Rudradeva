<?php

namespace App\Database\Seeds;

use CodeIgniter\Database\Seeder;

class AllDataSeeder extends Seeder
{
    public function run()
    {
        $db = \Config\Database::connect();

        // 1. Users & Agents
        $users = [
            [
                'id' => 'admin-1',
                'name' => 'Admin User',
                'email' => 'admin@rudradevaagro.com',
                'phone' => '+91 88862 54369',
                'role' => 'admin',
                'password' => 'admin123',
                'status' => 'active',
                'joinDate' => '2024-01-01',
            ],
            [
                'id' => 'agent-1',
                'name' => 'Rajesh Kumar',
                'email' => 'agent1@rudradevaagro.com',
                'phone' => '+91 98765 43210',
                'role' => 'agent',
                'password' => 'agent123',
                'status' => 'active',
                'joinDate' => '2024-02-15',
                'agentCode' => 'AG001',
                'totalReferrals' => 8,
                'totalCommission' => 180000,
                'pendingCommission' => 45000,
                'paidCommission' => 135000,
                'territory' => 'Guntur',
                'totalSales' => 4000000,
                'commission_rate' => '5%',
            ],
            [
                'id' => 'agent-2',
                'name' => 'Priya Sharma',
                'email' => 'agent2@rudradevaagro.com',
                'phone' => '+91 98765 43211',
                'role' => 'agent',
                'password' => 'agent123',
                'status' => 'active',
                'joinDate' => '2024-03-10',
                'agentCode' => 'AG002',
                'totalReferrals' => 5,
                'totalCommission' => 112500,
                'pendingCommission' => 22500,
                'paidCommission' => 90000,
                'territory' => 'Vijayawada',
                'totalSales' => 2500000,
                'commission_rate' => '5%',
            ],
            [
                'id' => 'agent-3',
                'name' => 'Suresh Reddy',
                'email' => 'agent3@rudradevaagro.com',
                'phone' => '+91 98765 43212',
                'role' => 'agent',
                'password' => 'agent123',
                'status' => 'active',
                'joinDate' => '2024-04-05',
                'agentCode' => 'AG003',
                'totalReferrals' => 3,
                'totalCommission' => 67500,
                'pendingCommission' => 22500,
                'paidCommission' => 45000,
                'territory' => 'Hyderabad',
                'totalSales' => 1500000,
                'commission_rate' => '5%',
            ],
        ];
        foreach ($users as $row) {
            $db->table('users')->ignore(true)->insert($row);
        }

        // 2. Referrals
        $referrals = [
            [
                'id' => 'ref-1',
                'agentId' => 'agent-1',
                'agentName' => 'Rajesh Kumar',
                'customerName' => 'Venkat Rao',
                'customerEmail' => 'venkat@example.com',
                'customerPhone' => '+91 99999 11111',
                'projectId' => 'proj-1',
                'projectName' => 'Narayana Vanam - 1',
                'plotSize' => '12.5 Cents',
                'investment' => 500000,
                'commission' => 25000,
                'commissionStatus' => 'paid',
                'date' => '2024-11-15',
                'status' => 'booked',
            ],
            [
                'id' => 'ref-2',
                'agentId' => 'agent-1',
                'agentName' => 'Rajesh Kumar',
                'customerName' => 'Lakshmi Devi',
                'customerEmail' => 'lakshmi@example.com',
                'customerPhone' => '+91 99999 22222',
                'projectId' => 'proj-1',
                'projectName' => 'Narayana Vanam - 1',
                'plotSize' => '12.5 Cents',
                'investment' => 500000,
                'commission' => 25000,
                'commissionStatus' => 'approved',
                'date' => '2024-12-01',
                'status' => 'booked',
            ],
            [
                'id' => 'ref-3',
                'agentId' => 'agent-1',
                'agentName' => 'Rajesh Kumar',
                'customerName' => 'Ramesh Babu',
                'customerEmail' => 'ramesh@example.com',
                'customerPhone' => '+91 99999 33333',
                'projectId' => 'proj-1',
                'projectName' => 'Narayana Vanam - 1',
                'plotSize' => '12.5 Cents',
                'investment' => 500000,
                'commission' => 25000,
                'commissionStatus' => 'pending',
                'date' => '2024-12-20',
                'status' => 'site_visit',
            ],
            [
                'id' => 'ref-4',
                'agentId' => 'agent-2',
                'agentName' => 'Priya Sharma',
                'customerName' => 'Anitha Reddy',
                'customerEmail' => 'anitha@example.com',
                'customerPhone' => '+91 99999 44444',
                'projectId' => 'proj-1',
                'projectName' => 'Narayana Vanam - 1',
                'plotSize' => '12.5 Cents',
                'investment' => 500000,
                'commission' => 25000,
                'commissionStatus' => 'paid',
                'date' => '2024-11-20',
                'status' => 'booked',
            ],
        ];
        foreach ($referrals as $row) {
            $db->table('referrals')->ignore(true)->insert($row);
        }

        // 3. Leads
        $leads = [
            [
                'id' => 'lead-1',
                'agentId' => 'agent-1',
                'name' => 'Krishna Murthy',
                'email' => 'krishna@example.com',
                'phone' => '+91 99999 55555',
                'projectInterest' => 'Narayana Vanam - 1',
                'budget' => '5-7 Lakhs',
                'source' => 'referral',
                'status' => 'new',
                'notes' => 'Interested in avocado farming',
                'createdDate' => '2024-12-25',
            ],
            [
                'id' => 'lead-2',
                'agentId' => 'agent-1',
                'name' => 'Vijay Kumar',
                'email' => 'vijay@example.com',
                'phone' => '+91 99999 66666',
                'projectInterest' => 'Narayana Vanam - 1',
                'budget' => '5-7 Lakhs',
                'source' => 'website',
                'status' => 'contacted',
                'notes' => 'Scheduled site visit for next week',
                'createdDate' => '2024-12-23',
                'lastContactDate' => '2024-12-24',
            ],
        ];
        foreach ($leads as $row) {
            $db->table('leads')->ignore(true)->insert($row);
        }

        // 4. Commissions
        $commissions = [
            [
                'id' => 'comm-1',
                'agentId' => 'agent-1',
                'agentName' => 'Rajesh Kumar',
                'referralId' => 'ref-1',
                'amount' => 25000,
                'status' => 'paid',
                'approvedDate' => '2024-11-20',
                'paidDate' => '2024-11-25',
                'paymentMode' => 'Bank Transfer',
                'transactionId' => 'TXN123456789',
            ],
            [
                'id' => 'comm-2',
                'agentId' => 'agent-1',
                'agentName' => 'Rajesh Kumar',
                'referralId' => 'ref-2',
                'amount' => 25000,
                'status' => 'approved',
                'approvedDate' => '2024-12-05',
            ],
            [
                'id' => 'comm-3',
                'agentId' => 'agent-1',
                'agentName' => 'Rajesh Kumar',
                'referralId' => 'ref-3',
                'amount' => 25000,
                'status' => 'pending',
            ],
        ];
        foreach ($commissions as $row) {
            $db->table('commissions')->ignore(true)->insert($row);
        }

        // 5. Testimonials
        $testimonials = [
            [
                'id' => '1',
                'name' => 'Ramesh Kumar',
                'role' => 'Investor',
                'location' => 'Guntur',
                'image' => 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop',
                'rating' => 5,
                'content' => 'Investing in Narayana Vanam - 1 was the best decision. The team is professional, transparent, and the avocado farming concept is brilliant. Already seeing great returns!',
            ],
            [
                'id' => '2',
                'name' => 'Lakshmi Devi',
                'role' => 'Channel Partner',
                'location' => 'Vijayawada',
                'image' => 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop',
                'rating' => 5,
                'content' => 'As a channel partner, I appreciate the excellent commission structure and support from Rudra Deva. My clients are extremely satisfied with their farmland investments.',
            ],
            [
                'id' => '3',
                'name' => 'Venkata Rao',
                'role' => 'Investor',
                'location' => 'Hyderabad',
                'image' => 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop',
                'rating' => 5,
                'content' => 'The location near Guntur is perfect, and the avocado cultivation is well-managed. This is a sustainable investment for my family\'s future. Highly recommended!',
            ],
        ];
        foreach ($testimonials as $row) {
            $db->table('testimonials')->ignore(true)->insert($row);
        }

        // 6. Gallery
        $galleries = [
            [
                'id' => 'gallery-1',
                'title' => 'Narayana Vanam - 1 Project Development',
                'description' => 'Witness the transformation of raw land into a thriving avocado plantation with modern agricultural infrastructure.',
                'location' => 'Near Guntur, Andhra Pradesh',
                'date' => 'December 2024',
                'coverImage' => 'https://images.unsplash.com/photo-1637922808382-0e5930886159?w=800&h=600&fit=crop',
                'images' => json_encode([
                    'https://images.unsplash.com/photo-1637922808382-0e5930886159?w=800&h=600&fit=crop',
                    'https://images.unsplash.com/photo-1626353104394-bdd191808b41?w=800&h=600&fit=crop',
                ]),
            ],
        ];
        foreach ($galleries as $row) {
            $db->table('gallery')->ignore(true)->insert($row);
        }

        // 7. Blogs
        $blogs = [
            [
                'id' => '1',
                'title' => 'Why Avocado Farming is the Future of Agricultural Investment',
                'excerpt' => 'Discover why avocado cultivation is becoming the most profitable and sustainable agricultural investment opportunity in India.',
                'content' => 'Avocado farming has emerged as one of the most lucrative agricultural investments in recent years...',
                'image' => 'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?w=800&h=600&fit=crop',
                'author' => 'Dr. Ramesh Kumar',
                'category' => 'Investment',
                'readTime' => '5 min read',
                'createdAt' => '2024-12-20 10:00:00',
                'updatedAt' => '2024-12-20 10:00:00',
            ],
        ];
        foreach ($blogs as $row) {
            $db->table('blogs')->ignore(true)->insert($row);
        }

        // 8. Banners
        $banners = [
            [
                'id' => 'slide-1',
                'title' => 'Invest in Premium Avocado Farmlands',
                'subtitle' => 'Secure Your Future with High-Yield Agricultural Investments',
                'image' => 'https://images.unsplash.com/photo-1637922808382-0e5930886159?w=1920&h=1080&fit=crop',
            ],
        ];
        foreach ($banners as $row) {
            $db->table('banner_slides')->ignore(true)->insert($row);
        }

        // 9. Channel Partners
        $partners = [
            [
                'id' => 'cp-1',
                'name' => 'Green Valley Associates',
                'email' => 'contact@greenvalley.com',
                'phone' => '+91 98765 11111',
                'location' => 'Vijayawada',
                'commission' => '5%',
                'totalDeals' => 24,
                'status' => 'Active',
                'joinDate' => '2024-01-15',
            ],
        ];
        foreach ($partners as $row) {
            $db->table('channel_partners')->ignore(true)->insert($row);
        }

        // 10. Enquiries
        $enquiries = [
            [
                'id' => 'enq-1',
                'name' => 'Ramesh Kumar',
                'email' => 'ramesh.k@example.com',
                'phone' => '+91 99999 11111',
                'interestedIn' => 'Narayana Vanam - 1',
                'message' => 'I am interested in purchasing agricultural land for avocado farming.',
                'status' => 'New',
                'date' => '2024-12-26',
            ],
        ];
        foreach ($enquiries as $row) {
            $db->table('enquiries')->ignore(true)->insert($row);
        }

        // 11. Landing Pages
        $landingPages = [
            [
                'id' => 'landing-1',
                'title' => 'Narayana Vanam - 1',
                'urlSlug' => 'narayana-vanam',
                'status' => 'published',
                'bannerImages' => json_encode(['https://images.unsplash.com/photo-1637922808382-0e5930886159']),
                'bannerTitle' => 'Narayana Vanam - 1',
                'bannerSubtitle' => 'Premium Avocado Farmland Investment Opportunity',
                'bannerCTA' => 'Enquire Now',
                'bannerCTALink' => '#enquiry',
                'sections' => json_encode([]),
                'seo' => json_encode([]),
                'createdAt' => '2024-01-15 10:00:00',
                'updatedAt' => '2024-12-20 10:00:00',
            ],
        ];
        foreach ($landingPages as $row) {
            $db->table('landing_pages')->ignore(true)->insert($row);
        }
    }
}
