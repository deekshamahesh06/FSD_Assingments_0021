const mongoose = require('mongoose');
const User = require('../models/User');
const Project = require('../models/Project');
const Team = require('../models/Team');
const Review = require('../models/Review');
const Document = require('../models/Document');
const Deadline = require('../models/Deadline');
const Notification = require('../models/Notification');
const Activity = require('../models/Activity');

const seedData = async () => {
  try {
    console.log('[Seed] Clearing existing collections...');
    await Promise.all([
      User.deleteMany({}),
      Project.deleteMany({}),
      Team.deleteMany({}),
      Review.deleteMany({}),
      Document.deleteMany({}),
      Deadline.deleteMany({}),
      Notification.deleteMany({}),
      Activity.deleteMany({}),
    ]);

    console.log('[Seed] Creating demo users...');
    // Alex Johnson (Student)
    const alex = await User.create({
      name: 'Alex Johnson',
      email: 'student@university.edu',
      password: 'password123',
      role: 'student',
      department: 'Computer Science & Engineering',
      studentId: 'STU-2026-8941',
      avatar: '/assets/alex_johnson.jpg',
      bio: 'Final year CS undergrad specializing in Intelligent Systems & Full-Stack Web Architecture.',
      phone: '+1 (555) 234-5678',
    });

    // Dr. Priya Sharma (Faculty)
    const priya = await User.create({
      name: 'Dr. Priya Sharma',
      email: 'faculty@university.edu',
      password: 'password123',
      role: 'faculty',
      title: 'Dr.',
      department: 'Computer Science & AI',
      facultyId: 'FAC-8042',
      avatar: '/assets/priya_sharma.jpg',
      bio: 'Associate Professor of Computer Science. Research focuses on Web Systems, Distributed AI, and Urban Computing.',
      phone: '+1 (555) 987-6543',
    });

    // Additional Faculty
    const profSmith = await User.create({
      name: 'Prof. Robert Smith',
      email: 'rsmith@university.edu',
      password: 'password123',
      role: 'faculty',
      title: 'Prof.',
      department: 'Software Engineering',
      facultyId: 'FAC-7011',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
    });

    // Teammates for Innovators
    const studentMarcus = await User.create({
      name: 'Marcus Wright',
      email: 'marcus@university.edu',
      password: 'password123',
      role: 'student',
      department: 'Computer Science',
      studentId: 'STU-2026-8942',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150',
    });

    const studentEmily = await User.create({
      name: 'Emily Davis',
      email: 'emily@university.edu',
      password: 'password123',
      role: 'student',
      department: 'Computer Science',
      studentId: 'STU-2026-8943',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
    });

    const studentRohit = await User.create({
      name: 'Rohit Verma',
      email: 'rohit@university.edu',
      password: 'password123',
      role: 'student',
      department: 'Computer Science',
      studentId: 'STU-2026-8944',
      avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150',
    });

    console.log('[Seed] Creating teams...');
    // Team Innovators
    const teamInnovators = await Team.create({
      name: 'Innovators',
      leader: alex._id,
      inviteCode: 'INNOVATE-2026',
      members: [
        { user: alex._id, name: 'Alex Johnson', email: 'student@university.edu', role: 'Team Lead & Full Stack Dev', avatar: '/assets/alex_johnson.jpg' },
        { user: studentMarcus._id, name: 'Marcus Wright', email: 'marcus@university.edu', role: 'Backend & ML Engineer', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150' },
        { user: studentEmily._id, name: 'Emily Davis', email: 'emily@university.edu', role: 'UI/UX & Frontend Dev', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150' },
        { user: studentRohit._id, name: 'Rohit Verma', email: 'rohit@university.edu', role: 'Data Engineer & QA', avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150' },
      ],
    });

    // Team Tech Titans
    const teamTechTitans = await Team.create({
      name: 'Tech Titans',
      leader: alex._id,
      inviteCode: 'TITANS-2026',
      members: [
        { name: 'David Kim', email: 'david@university.edu', role: 'Team Lead' },
        { name: 'Rachel Patel', email: 'rachel@university.edu', role: 'Computer Vision Specialist' },
        { name: 'John Doe', email: 'johndoe@university.edu', role: 'Cloud Architect' },
      ],
    });

    // Team Code Crafters
    const teamCodeCrafters = await Team.create({
      name: 'Code Crafters',
      leader: alex._id,
      inviteCode: 'CRAFTERS-2026',
      members: [
        { name: 'Sarah Lin', email: 'sarah@university.edu', role: 'Team Lead' },
        { name: 'James Smith', email: 'james@university.edu', role: 'Mobile Dev' },
        { name: 'Priya Nair', email: 'pnair@university.edu', role: 'Security Engineer' },
        { name: 'Leo Vance', email: 'leo@university.edu', role: 'Frontend Dev' },
      ],
    });

    console.log('[Seed] Creating projects...');
    // 1. Smart Campus Navigation (Student's Primary Active Project)
    const smartCampusNav = await Project.create({
      title: 'Smart Campus Navigation',
      tagline: 'AI-assisted indoor-outdoor campus mapping & route guidance for universities',
      description: 'A comprehensive mobile-friendly progressive web platform offering precision turn-by-turn navigation across multi-floor campus buildings, ADA accessibility routes, augmented reality wayfinding markers, and real-time seminar room scheduling.',
      category: 'Web & AI',
      student: alex._id,
      facultyGuide: priya._id,
      team: teamInnovators._id,
      teamName: 'Innovators',
      memberCount: 4,
      status: 'Under Review',
      progress: 80,
      objectives: [
        'Build multi-level interactive vector campus maps with SVG & WebGL',
        'Integrate hybrid positioning with BLE beacons and Wi-Fi RTT',
        'Deliver wheelchair-accessible routing with elevator priority',
        'Support voice-guided prompts with natural language faculty search',
      ],
      techStack: ['React', 'Node.js', 'Express', 'MongoDB', 'Three.js', 'Tailwind CSS'],
      milestones: [
        { title: 'Team Created', order: 1, status: 'completed', completedAt: new Date(Date.now() - 14 * 86400000) },
        { title: 'Proposal Submitted', order: 2, status: 'completed', completedAt: new Date(Date.now() - 10 * 86400000) },
        { title: 'Docs Uploaded', order: 3, status: 'completed', completedAt: new Date(Date.now() - 6 * 86400000) },
        { title: 'Faculty Review', order: 4, status: 'in_progress', completedAt: null },
        { title: 'Final Approval', order: 5, status: 'pending', completedAt: null },
      ],
      submissionDate: new Date('2026-09-06'),
      feedbackCount: 3,
    });

    // 2. AI Attendance System
    const aiAttendance = await Project.create({
      title: 'AI Attendance System',
      tagline: 'Automated facial recognition & geofenced classroom presence verification',
      description: 'Automated high-accuracy student attendance tracking utilizing Edge AI camera feeds and anti-spoofing algorithms for lecture halls.',
      category: 'Web & AI',
      student: alex._id,
      facultyGuide: priya._id,
      team: teamTechTitans._id,
      teamName: 'Tech Titans',
      memberCount: 3,
      status: 'Pending Review',
      progress: 50,
      objectives: [
        'Sub-second multi-face recognition for 80-seat auditoriums',
        'Live anti-spoofing depth analysis preventing screen replay attacks',
        'Automated SIS gradebook synchronization and absence alerts',
      ],
      techStack: ['Python', 'OpenCV', 'PyTorch', 'FastAPI', 'React'],
      milestones: [
        { title: 'Team Created', order: 1, status: 'completed', completedAt: new Date(Date.now() - 12 * 86400000) },
        { title: 'Proposal Submitted', order: 2, status: 'completed', completedAt: new Date(Date.now() - 8 * 86400000) },
        { title: 'Docs Uploaded', order: 3, status: 'in_progress', completedAt: null },
        { title: 'Faculty Review', order: 4, status: 'pending', completedAt: null },
        { title: 'Final Approval', order: 5, status: 'pending', completedAt: null },
      ],
      submissionDate: new Date('2026-09-05'),
      feedbackCount: 1,
    });

    // 3. Campus Safety App
    const campusSafety = await Project.create({
      title: 'Campus Safety App',
      tagline: 'Instant SOS dispatch and companion night-walk tracking system',
      description: 'Zero-latency emergency SOS beacon network connecting university police, rapid safety escorts, and verified night-walk buddies.',
      category: 'Mobile & Cloud',
      student: studentMarcus._id,
      facultyGuide: priya._id,
      team: teamCodeCrafters._id,
      teamName: 'Code Crafters',
      memberCount: 4,
      status: 'Approved',
      progress: 100,
      objectives: [
        'Single-tap silent emergency distress beacon with live GPS tracking',
        'Automated blue-light emergency pole sensor integration',
        'End-to-end encrypted dispatch bridge for university security',
      ],
      techStack: ['React Native', 'Node.js', 'WebSockets', 'Redis', 'PostgreSQL'],
      milestones: [
        { title: 'Team Created', order: 1, status: 'completed', completedAt: new Date(Date.now() - 20 * 86400000) },
        { title: 'Proposal Submitted', order: 2, status: 'completed', completedAt: new Date(Date.now() - 16 * 86400000) },
        { title: 'Docs Uploaded', order: 3, status: 'completed', completedAt: new Date(Date.now() - 12 * 86400000) },
        { title: 'Faculty Review', order: 4, status: 'completed', completedAt: new Date(Date.now() - 6 * 86400000) },
        { title: 'Final Approval', order: 5, status: 'completed', completedAt: new Date(Date.now() - 2 * 86400000) },
      ],
      submissionDate: new Date('2026-09-04'),
      feedbackCount: 4,
    });

    // Additional faculty projects to hit the stats: 12 assigned, 4 pending, 6 approved, 2 changes requested
    const additionalProjects = [
      {
        title: 'Autonomous Library Book Rover',
        category: 'Robotics & IoT',
        teamName: 'RoboKnights',
        memberCount: 3,
        status: 'Pending Review',
        progress: 40,
        student: studentEmily._id,
      },
      {
        title: 'Decentralized Academic Credential Ledger',
        category: 'Blockchain',
        teamName: 'BlockChainers',
        memberCount: 4,
        status: 'Pending Review',
        progress: 35,
        student: studentRohit._id,
      },
      {
        title: 'Microgrid Energy Optimization Engine',
        category: 'IoT & CleanTech',
        teamName: 'EcoWatts',
        memberCount: 4,
        status: 'Approved',
        progress: 100,
        student: alex._id,
      },
      {
        title: 'Peer-to-Peer Lab Equipment Sharing',
        category: 'Web & AI',
        teamName: 'LabLink',
        memberCount: 3,
        status: 'Approved',
        progress: 100,
        student: studentMarcus._id,
      },
      {
        title: 'AR Chemistry Molecule Visualizer',
        category: 'AR/VR',
        teamName: 'AtomVision',
        memberCount: 4,
        status: 'Approved',
        progress: 100,
        student: studentEmily._id,
      },
      {
        title: 'Automated Cafeteria Food Waste Tracker',
        category: 'Web & AI',
        teamName: 'GreenPlate',
        memberCount: 3,
        status: 'Approved',
        progress: 100,
        student: studentRohit._id,
      },
      {
        title: 'Student Wellbeing Pulse Monitor',
        category: 'HealthTech',
        teamName: 'CareCampus',
        memberCount: 4,
        status: 'Approved',
        progress: 100,
        student: alex._id,
      },
      {
        title: 'Quantum Key Distribution Simulation',
        category: 'Quantum Computing',
        teamName: 'QubitForce',
        memberCount: 3,
        status: 'Changes Requested',
        progress: 60,
        student: studentMarcus._id,
      },
      {
        title: 'Crowdsourced Campus Transit Dispatcher',
        category: 'Mobile & Cloud',
        teamName: 'MetroCampus',
        memberCount: 4,
        status: 'Changes Requested',
        progress: 55,
        student: studentEmily._id,
      },
    ];

    for (const p of additionalProjects) {
      await Project.create({
        title: p.title,
        description: `Advanced engineering initiative researching ${p.title} for smart institutional scalability.`,
        category: p.category,
        student: p.student,
        facultyGuide: priya._id,
        teamName: p.teamName,
        memberCount: p.memberCount,
        status: p.status,
        progress: p.progress,
        techStack: ['React', 'Python', 'Docker', 'MongoDB'],
        submissionDate: new Date('2026-09-02'),
      });
    }

    console.log('[Seed] Creating deadlines...');
    await Deadline.create([
      {
        title: 'Proposal Revision',
        dueDate: new Date('2026-09-12'),
        daysRemaining: '2 days remaining',
        badgeVariant: 'amber',
        category: 'Documentation',
      },
      {
        title: 'Final Documentation',
        dueDate: new Date('2026-09-18'),
        daysRemaining: '8 days remaining',
        badgeVariant: 'purple',
        category: 'Reports',
      },
      {
        title: 'Project Presentation',
        dueDate: new Date('2026-09-25'),
        daysRemaining: '15 days remaining',
        badgeVariant: 'purple',
        category: 'Viva & Evaluation',
      },
    ]);

    console.log('[Seed] Creating reviews & feedback...');
    await Review.create({
      project: smartCampusNav._id,
      faculty: priya._id,
      status: 'Under Review',
      rating: 4.5,
      comments: 'Dr. Priya Sharma added feedback: Thorough literature review and strong technical roadmap. Make sure indoor beacon calibrations are validated against thick concrete campus walls in Building 3.',
      strengths: 'Clear UI wireframes, sensible schema design, and modular microservices.',
      suggestedImprovements: 'Include fallback dead-reckoning algorithm for low-signal basements.',
    });

    console.log('[Seed] Creating documents...');
    await Document.create([
      {
        title: 'Project Proposal: Smart Campus Navigation v1.2',
        originalName: 'Smart_Campus_Navigation_Proposal.pdf',
        fileName: 'seed-proposal-smart-campus.pdf',
        fileUrl: '/uploads/sample-proposal.pdf',
        fileType: 'pdf',
        fileSize: 2450000,
        project: smartCampusNav._id,
        uploadedBy: alex._id,
        category: 'Proposal',
      },
      {
        title: 'System Architecture Specification & BLE Topology',
        originalName: 'System_Architecture_Diagram_v2.pdf',
        fileName: 'seed-architecture.pdf',
        fileUrl: '/uploads/sample-architecture.pdf',
        fileType: 'pdf',
        fileSize: 4120000,
        project: smartCampusNav._id,
        uploadedBy: alex._id,
        category: 'System Architecture',
      },
    ]);

    console.log('[Seed] Creating activities & notifications...');
    await Activity.create([
      {
        user: priya._id,
        project: smartCampusNav._id,
        action: 'Dr. Priya Sharma added feedback',
        timeTag: 'TODAY',
      },
      {
        user: alex._id,
        project: smartCampusNav._id,
        action: 'Proposal submitted successfully',
        timeTag: 'YESTERDAY',
      },
    ]);

    await Notification.create([
      {
        recipient: alex._id,
        sender: priya._id,
        title: 'Faculty Feedback Received',
        message: 'Dr. Priya Sharma provided detailed review notes on your Smart Campus Navigation proposal.',
        type: 'feedback',
        project: smartCampusNav._id,
      },
      {
        recipient: alex._id,
        sender: priya._id,
        title: 'Milestone Progress Approved',
        message: 'Phase 3 "Docs Uploaded" was accepted for evaluation.',
        type: 'status_change',
        project: smartCampusNav._id,
      },
    ]);

    console.log('[Seed] Seed data successfully populated!');
  } catch (err) {
    console.error('[Seed] Error seeding database:', err);
    throw err;
  }
};

module.exports = seedData;

if (require.main === module) {
  const connectDB = require('../config/db');
  require('dotenv').config();
  connectDB().then(async () => {
    await seedData();
    process.exit(0);
  });
}
