// Application data
let appData = {
  "projects": [
    {
      "id": "proj-1",
      "name": "Website Redesign",
      "description": "Complete overhaul of company website with modern design and improved UX",
      "status": "In Progress",
      "priority": "High",
      "progress": 75,
      "startDate": "2025-07-01",
      "dueDate": "2025-09-15",
      "budget": 25000,
      "teamMembers": ["user-1", "user-2", "user-3"],
      "createdAt": "2025-07-01T00:00:00Z"
    },
    {
      "id": "proj-2",
      "name": "Mobile App Development",
      "description": "Native mobile application for iOS and Android platforms",
      "status": "Planning",
      "priority": "Critical",
      "progress": 15,
      "startDate": "2025-08-01",
      "dueDate": "2025-12-31",
      "budget": 75000,
      "teamMembers": ["user-2", "user-4", "user-5"],
      "createdAt": "2025-07-15T00:00:00Z"
    },
    {
      "id": "proj-3",
      "name": "Marketing Campaign Q4",
      "description": "Digital marketing campaign for Q4 product launch",
      "status": "Review",
      "priority": "Medium",
      "progress": 90,
      "startDate": "2025-06-15",
      "dueDate": "2025-08-30",
      "budget": 15000,
      "teamMembers": ["user-6", "user-7"],
      "createdAt": "2025-06-15T00:00:00Z"
    },
    {
      "id": "proj-4",
      "name": "Database Migration",
      "description": "Migrate legacy database to cloud infrastructure",
      "status": "Completed",
      "priority": "High",
      "progress": 100,
      "startDate": "2025-05-01",
      "dueDate": "2025-07-01",
      "budget": 35000,
      "teamMembers": ["user-1", "user-8"],
      "createdAt": "2025-05-01T00:00:00Z"
    },
    {
      "id": "proj-5",
      "name": "Customer Portal",
      "description": "Self-service portal for customer account management",
      "status": "In Progress",
      "priority": "Medium",
      "progress": 45,
      "startDate": "2025-07-20",
      "dueDate": "2025-10-15",
      "budget": 40000,
      "teamMembers": ["user-2", "user-3", "user-5"],
      "createdAt": "2025-07-20T00:00:00Z"
    }
  ],
  "tasks": [
    {
      "id": "task-1",
      "title": "Create wireframes for homepage",
      "description": "Design initial wireframes for the new homepage layout",
      "status": "Done",
      "priority": "High",
      "projectId": "proj-1",
      "assigneeId": "user-3",
      "dueDate": "2025-07-15",
      "createdAt": "2025-07-02T00:00:00Z"
    },
    {
      "id": "task-2",
      "title": "Develop responsive navigation",
      "description": "Implement mobile-responsive navigation component",
      "status": "In Progress",
      "priority": "High",
      "projectId": "proj-1",
      "assigneeId": "user-1",
      "dueDate": "2025-08-20",
      "createdAt": "2025-07-08T00:00:00Z"
    },
    {
      "id": "task-3",
      "title": "Set up development environment",
      "description": "Configure React Native development environment and tooling",
      "status": "To Do",
      "priority": "Critical",
      "projectId": "proj-2",
      "assigneeId": "user-2",
      "dueDate": "2025-08-10",
      "createdAt": "2025-07-20T00:00:00Z"
    },
    {
      "id": "task-4",
      "title": "Market research analysis",
      "description": "Compile and analyze market research data for campaign strategy",
      "status": "Review",
      "priority": "Medium",
      "projectId": "proj-3",
      "assigneeId": "user-6",
      "dueDate": "2025-08-25",
      "createdAt": "2025-06-20T00:00:00Z"
    },
    {
      "id": "task-5",
      "title": "Database schema design",
      "description": "Design new database schema for customer portal",
      "status": "To Do",
      "priority": "High",
      "projectId": "proj-5",
      "assigneeId": "user-8",
      "dueDate": "2025-08-30",
      "createdAt": "2025-07-22T00:00:00Z"
    },
    {
      "id": "task-6",
      "title": "User authentication system",
      "description": "Implement secure user authentication and authorization",
      "status": "In Progress",
      "priority": "Critical",
      "projectId": "proj-5",
      "assigneeId": "user-2",
      "dueDate": "2025-09-05",
      "createdAt": "2025-07-25T00:00:00Z"
    },
    {
      "id": "task-7",
      "title": "Content strategy planning",
      "description": "Develop content strategy for Q4 marketing campaign",
      "status": "Review",
      "priority": "Medium",
      "projectId": "proj-3",
      "assigneeId": "user-7",
      "dueDate": "2025-08-15",
      "createdAt": "2025-06-25T00:00:00Z"
    },
    {
      "id": "task-8",
      "title": "API documentation",
      "description": "Create comprehensive API documentation for mobile app",
      "status": "To Do",
      "priority": "Medium",
      "projectId": "proj-2",
      "assigneeId": "user-4",
      "dueDate": "2025-09-01",
      "createdAt": "2025-07-28T00:00:00Z"
    }
  ],
  "teamMembers": [
    {
      "id": "user-1",
      "name": "Alex Chen",
      "email": "alex.chen@businesshub.com",
      "role": "Senior Full Stack Developer",
      "department": "Engineering",
      "avatar": "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      "joinDate": "2023-03-15",
      "tasksCompleted": 47,
      "currentProjects": ["proj-1", "proj-4"],
      "lastActive": "2025-08-24T10:30:00Z"
    },
    {
      "id": "user-2",
      "name": "Sarah Johnson",
      "email": "sarah.johnson@businesshub.com",
      "role": "Lead Frontend Developer",
      "department": "Engineering",
      "avatar": "https://images.unsplash.com/photo-1494790108755-2616b612b65c?w=150&h=150&fit=crop&crop=face",
      "joinDate": "2023-01-20",
      "tasksCompleted": 52,
      "currentProjects": ["proj-1", "proj-2", "proj-5"],
      "lastActive": "2025-08-24T11:15:00Z"
    },
    {
      "id": "user-3",
      "name": "Mike Rodriguez",
      "email": "mike.rodriguez@businesshub.com",
      "role": "UX/UI Designer",
      "department": "Design",
      "avatar": "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=150&h=150&fit=crop&crop=face",
      "joinDate": "2023-05-10",
      "tasksCompleted": 38,
      "currentProjects": ["proj-1", "proj-5"],
      "lastActive": "2025-08-24T09:45:00Z"
    },
    {
      "id": "user-4",
      "name": "Emily Davis",
      "email": "emily.davis@businesshub.com",
      "role": "Mobile Developer",
      "department": "Engineering",
      "avatar": "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
      "joinDate": "2023-08-01",
      "tasksCompleted": 29,
      "currentProjects": ["proj-2"],
      "lastActive": "2025-08-24T08:20:00Z"
    },
    {
      "id": "user-5",
      "name": "David Park",
      "email": "david.park@businesshub.com",
      "role": "Backend Developer",
      "department": "Engineering",
      "avatar": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      "joinDate": "2023-06-20",
      "tasksCompleted": 35,
      "currentProjects": ["proj-2", "proj-5"],
      "lastActive": "2025-08-24T10:10:00Z"
    },
    {
      "id": "user-6",
      "name": "Lisa Thompson",
      "email": "lisa.thompson@businesshub.com",
      "role": "Marketing Manager",
      "department": "Marketing",
      "avatar": "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face",
      "joinDate": "2023-02-28",
      "tasksCompleted": 41,
      "currentProjects": ["proj-3"],
      "lastActive": "2025-08-24T09:30:00Z"
    },
    {
      "id": "user-7",
      "name": "James Wilson",
      "email": "james.wilson@businesshub.com",
      "role": "Content Strategist",
      "department": "Marketing",
      "avatar": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face",
      "joinDate": "2023-04-12",
      "tasksCompleted": 33,
      "currentProjects": ["proj-3"],
      "lastActive": "2025-08-24T11:00:00Z"
    },
    {
      "id": "user-8",
      "name": "Rachel Kim",
      "email": "rachel.kim@businesshub.com",
      "role": "Database Administrator",
      "department": "Engineering",
      "avatar": "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=150&h=150&fit=crop&crop=face",
      "joinDate": "2023-07-05",
      "tasksCompleted": 26,
      "currentProjects": ["proj-4", "proj-5"],
      "lastActive": "2025-08-24T10:45:00Z"
    }
  ],
  "businessMetrics": {
    "totalRevenue": 485000,
    "revenueGrowth": 12.5,
    "activeProjects": 4,
    "completedProjects": 1,
    "totalTasks": 73,
    "completedTasks": 58,
    "teamSize": 8,
    "monthlyData": [
      { "month": "Jan", "revenue": 32000, "projects": 2 },
      { "month": "Feb", "revenue": 38000, "projects": 3 },
      { "month": "Mar", "revenue": 41000, "projects": 4 },
      { "month": "Apr", "revenue": 45000, "projects": 3 },
      { "month": "May", "revenue": 52000, "projects": 5 },
      { "month": "Jun", "revenue": 48000, "projects": 4 },
      { "month": "Jul", "revenue": 55000, "projects": 5 },
      { "month": "Aug", "revenue": 62000, "projects": 5 }
    ]
  },
  "recentActivity": [
    {
      "id": "activity-1",
      "type": "task_completed",
      "message": "Alex Chen completed 'Create wireframes for homepage'",
      "timestamp": "2025-08-24T10:30:00Z",
      "userId": "user-1",
      "projectId": "proj-1"
    },
    {
      "id": "activity-2",
      "type": "project_updated",
      "message": "Sarah Johnson updated project 'Website Redesign' progress to 75%",
      "timestamp": "2025-08-24T09:15:00Z",
      "userId": "user-2",
      "projectId": "proj-1"
    },
    {
      "id": "activity-3",
      "type": "team_member_joined",
      "message": "Emily Davis joined the Mobile App Development project",
      "timestamp": "2025-08-23T16:45:00Z",
      "userId": "user-4",
      "projectId": "proj-2"
    },
    {
      "id": "activity-4",
      "type": "task_created",
      "message": "Mike Rodriguez created new task 'User authentication system'",
      "timestamp": "2025-08-23T14:20:00Z",
      "userId": "user-3",
      "projectId": "proj-5"
    },
    {
      "id": "activity-5",
      "type": "milestone_reached",
      "message": "Marketing Campaign Q4 reached 90% completion",
      "timestamp": "2025-08-23T11:30:00Z",
      "userId": "user-6",
      "projectId": "proj-3"
    }
  ]
};

// Application state
let currentSection = 'dashboard';
let charts = {};
let draggedTask = null;

// Initialize Application when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded, initializing app...');
    initializeApp();
});

// Initialize Application
function initializeApp() {
    console.log('Initializing application...');
    
    // Render all content first
    renderCurrentDate();
    renderDashboard();
    renderProjects();
    renderTasks();
    renderTeam();
    
    // Setup functionality
    setupNavigation();
    setupModals();
    setupSearch();
    setupTheme();
    setupDragAndDrop();
    setupOtherFeatures();
    
    // Show dashboard by default
    showSection('dashboard');
    
    console.log('Application initialized successfully');
}

// Setup Navigation
function setupNavigation() {
    console.log('Setting up navigation...');
    
    // Get all sidebar items
    const sidebarItems = document.querySelectorAll('.sidebar-item');
    
    sidebarItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            const section = this.getAttribute('data-section');
            console.log('Sidebar clicked:', section);
            
            if (section) {
                navigateToSection(section);
            }
        });
    });

    // Setup sidebar toggle for mobile
    const sidebarToggle = document.querySelector('.sidebar-toggle');
    if (sidebarToggle) {
        sidebarToggle.addEventListener('click', function(e) {
            e.preventDefault();
            const sidebar = document.querySelector('.sidebar');
            if (sidebar) {
                sidebar.classList.toggle('open');
            }
        });
    }

    // Close sidebar when clicking outside on mobile
    document.addEventListener('click', function(e) {
        if (window.innerWidth <= 768) {
            const sidebar = document.querySelector('.sidebar');
            const sidebarToggle = document.querySelector('.sidebar-toggle');
            
            if (sidebar && !sidebar.contains(e.target) && 
                sidebarToggle && !sidebarToggle.contains(e.target)) {
                sidebar.classList.remove('open');
            }
        }
    });
}

// Navigate to Section
function navigateToSection(section) {
    console.log('Navigating to section:', section);
    
    if (!section) return;
    
    // Update active sidebar item
    document.querySelectorAll('.sidebar-item').forEach(item => {
        item.classList.remove('active');
    });
    
    const activeItem = document.querySelector(`[data-section="${section}"]`);
    if (activeItem) {
        activeItem.classList.add('active');
    }

    // Show the correct section
    showSection(section);

    // Update breadcrumb
    const sectionNames = {
        dashboard: 'Dashboard',
        projects: 'Projects', 
        tasks: 'Tasks',
        team: 'Team',
        analytics: 'Analytics',
        settings: 'Settings'
    };
    
    const breadcrumbElement = document.getElementById('current-section');
    if (breadcrumbElement) {
        breadcrumbElement.textContent = sectionNames[section] || section;
    }

    currentSection = section;

    // Close mobile sidebar
    if (window.innerWidth <= 768) {
        const sidebar = document.querySelector('.sidebar');
        if (sidebar) {
            sidebar.classList.remove('open');
        }
    }
    
    console.log('Navigation completed to:', section);
}

// Show Section
function showSection(section) {
    console.log('Showing section:', section);
    
    // Hide all sections first
    const allSections = document.querySelectorAll('.content-section');
    allSections.forEach(sec => {
        sec.classList.remove('active');
        sec.style.display = 'none';
    });

    // Show the target section
    const targetSection = document.getElementById(`${section}-section`);
    if (targetSection) {
        targetSection.classList.add('active');
        targetSection.style.display = 'block';
        
        // Special handling for analytics section - render charts
        if (section === 'analytics') {
            setTimeout(() => {
                renderAnalytics();
            }, 100);
        }
        
        console.log('Section displayed:', section);
    } else {
        console.error('Section not found:', `${section}-section`);
    }
}

// Setup Modals
function setupModals() {
    console.log('Setting up modals...');
    
    // Modal trigger buttons
    const modalButtons = [
        { buttonId: 'add-project-btn', modalId: 'project-modal' },
        { buttonId: 'new-project-btn', modalId: 'project-modal' },
        { buttonId: 'add-task-btn', modalId: 'task-modal' },
        { buttonId: 'new-task-btn', modalId: 'task-modal' }
    ];

    modalButtons.forEach(config => {
        const button = document.getElementById(config.buttonId);
        if (button) {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                console.log('Opening modal:', config.modalId);
                openModal(config.modalId);
                
                if (config.modalId === 'task-modal') {
                    populateTaskFormSelects();
                }
            });
        }
    });

    // Modal close buttons
    document.querySelectorAll('.modal').forEach(modal => {
        const closeBtn = modal.querySelector('.modal-close');
        const cancelBtn = modal.querySelector('.modal-cancel');
        
        if (closeBtn) {
            closeBtn.addEventListener('click', function(e) {
                e.preventDefault();
                closeModal(modal.id);
            });
        }
        
        if (cancelBtn) {
            cancelBtn.addEventListener('click', function(e) {
                e.preventDefault();
                closeModal(modal.id);
            });
        }
        
        // Close modal when clicking outside
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                closeModal(modal.id);
            }
        });
    });

    // Setup form handlers
    setupProjectForm();
    setupTaskForm();
}

// Open Modal
function openModal(modalId) {
    console.log('Opening modal:', modalId);
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('hidden');
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
        console.log('Modal opened successfully:', modalId);
    } else {
        console.error('Modal not found:', modalId);
    }
}

// Close Modal
function closeModal(modalId) {
    console.log('Closing modal:', modalId);
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('hidden');
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
        
        // Reset form if exists
        const form = modal.querySelector('form');
        if (form) {
            form.reset();
        }
    }
}

// Setup Project Form
function setupProjectForm() {
    const form = document.getElementById('project-form');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(form);
            const projectData = {
                id: 'proj-' + Date.now(),
                name: formData.get('name'),
                description: formData.get('description'),
                status: 'Planning',
                priority: formData.get('priority'),
                progress: 0,
                startDate: formData.get('startDate'),
                dueDate: formData.get('dueDate'),
                budget: parseInt(formData.get('budget')) || 0,
                teamMembers: [],
                createdAt: new Date().toISOString()
            };

            appData.projects.push(projectData);
            renderProjects();
            renderDashboard();
            closeModal('project-modal');
            
            addActivity(`New project "${projectData.name}" created`, 'project_created');
        });
    }
}

// Setup Task Form
function setupTaskForm() {
    const form = document.getElementById('task-form');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(form);
            const taskData = {
                id: 'task-' + Date.now(),
                title: formData.get('title'),
                description: formData.get('description'),
                status: 'To Do',
                priority: formData.get('priority'),
                projectId: formData.get('projectId'),
                assigneeId: formData.get('assigneeId'),
                dueDate: formData.get('dueDate'),
                createdAt: new Date().toISOString()
            };

            appData.tasks.push(taskData);
            renderTasks();
            renderDashboard();
            closeModal('task-modal');
            
            const assignee = appData.teamMembers.find(m => m.id === taskData.assigneeId);
            addActivity(`New task "${taskData.title}" assigned to ${assignee?.name || 'Unassigned'}`, 'task_created');
        });
    }
}

// Populate Task Form Selects
function populateTaskFormSelects() {
    const projectSelect = document.getElementById('task-project-select');
    const assigneeSelect = document.getElementById('task-assignee-select');

    if (projectSelect) {
        projectSelect.innerHTML = '<option value="">Select Project</option>';
        appData.projects.forEach(project => {
            if (project.status !== 'Completed') {
                const option = document.createElement('option');
                option.value = project.id;
                option.textContent = project.name;
                projectSelect.appendChild(option);
            }
        });
    }

    if (assigneeSelect) {
        assigneeSelect.innerHTML = '<option value="">Select Assignee</option>';
        appData.teamMembers.forEach(member => {
            const option = document.createElement('option');
            option.value = member.id;
            option.textContent = member.name;
            assigneeSelect.appendChild(option);
        });
    }
}

// Setup Search
function setupSearch() {
    const searchInput = document.getElementById('global-search');
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const query = this.value.toLowerCase();
            console.log('Searching for:', query);
        });
    }
}

// Setup Theme
function setupTheme() {
    const themeSelector = document.getElementById('theme-selector');
    if (themeSelector) {
        themeSelector.addEventListener('change', function() {
            const theme = this.value;
            console.log('Theme changed to:', theme);
            
            if (theme === 'system') {
                document.documentElement.removeAttribute('data-color-scheme');
            } else {
                document.documentElement.setAttribute('data-color-scheme', theme);
            }
        });
    }
}

// Setup Other Features
function setupOtherFeatures() {
    // Export Data button
    const exportBtn = document.getElementById('export-btn');
    if (exportBtn) {
        exportBtn.addEventListener('click', function() {
            try {
                const dataStr = JSON.stringify(appData, null, 2);
                const dataBlob = new Blob([dataStr], { type: 'application/json' });
                const url = URL.createObjectURL(dataBlob);
                
                const link = document.createElement('a');
                link.href = url;
                link.download = 'businesshub-data.json';
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
                
                URL.revokeObjectURL(url);
                console.log('Data exported successfully');
            } catch (error) {
                console.error('Export failed:', error);
                alert('Export failed. Please try again.');
            }
        });
    }

    // Settings form
    const settingsForm = document.querySelector('.settings-form');
    if (settingsForm) {
        settingsForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Settings saved successfully!');
        });
    }

    // Other buttons
    const inviteMemberBtn = document.getElementById('invite-member-btn');
    if (inviteMemberBtn) {
        inviteMemberBtn.addEventListener('click', function() {
            alert('Invite team member feature would integrate with email service');
        });
    }

    const addMemberBtn = document.getElementById('add-member-btn');
    if (addMemberBtn) {
        addMemberBtn.addEventListener('click', function() {
            alert('Add team member feature would show a form to add new members');
        });
    }
}

// Render Current Date
function renderCurrentDate() {
    const dateElement = document.getElementById('current-date');
    if (dateElement) {
        const now = new Date();
        const options = { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        };
        dateElement.textContent = now.toLocaleDateString('en-US', options);
    }
}

// Render Dashboard
function renderDashboard() {
    console.log('Rendering dashboard...');
    
    // Update metrics
    const totalRevenue = document.getElementById('total-revenue');
    const revenueGrowth = document.getElementById('revenue-growth');
    const activeProjects = document.getElementById('active-projects');
    const teamSize = document.getElementById('team-size');
    const pendingTasks = document.getElementById('pending-tasks');

    if (totalRevenue) totalRevenue.textContent = `$${appData.businessMetrics.totalRevenue.toLocaleString()}`;
    if (revenueGrowth) revenueGrowth.textContent = `+${appData.businessMetrics.revenueGrowth}%`;
    if (activeProjects) activeProjects.textContent = appData.projects.filter(p => p.status !== 'Completed').length;
    if (teamSize) teamSize.textContent = appData.teamMembers.length;
    
    const pendingTasksCount = appData.tasks.filter(task => task.status !== 'Done').length;
    if (pendingTasks) pendingTasks.textContent = pendingTasksCount;

    renderActivityFeed();
}

// Render Activity Feed
function renderActivityFeed() {
    const feedElement = document.getElementById('activity-feed');
    if (!feedElement) return;

    feedElement.innerHTML = appData.recentActivity.map(activity => {
        const timeAgo = getTimeAgo(activity.timestamp);
        return `
            <div class="activity-item">
                <div class="activity-icon">${getActivityIcon(activity.type)}</div>
                <div class="activity-content">
                    <p class="activity-message">${activity.message}</p>
                    <div class="activity-time">${timeAgo}</div>
                </div>
            </div>
        `;
    }).join('');
}

// Get Activity Icon
function getActivityIcon(type) {
    const icons = {
        task_completed: '✅',
        project_updated: '📁',
        team_member_joined: '👥',
        task_created: '✨',
        milestone_reached: '🎯',
        project_created: '🚀',
        task_updated: '🔄'
    };
    return icons[type] || '📝';
}

// Get Time Ago
function getTimeAgo(timestamp) {
    const now = new Date();
    const past = new Date(timestamp);
    const diffInMinutes = Math.floor((now - past) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes} minutes ago`;
    
    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) return `${diffInHours} hours ago`;
    
    const diffInDays = Math.floor(diffInHours / 24);
    return `${diffInDays} days ago`;
}

// Add Activity
function addActivity(message, type) {
    const newActivity = {
        id: 'activity-' + Date.now(),
        type: type,
        message: message,
        timestamp: new Date().toISOString(),
        userId: 'current-user'
    };
    
    appData.recentActivity.unshift(newActivity);
    if (appData.recentActivity.length > 10) {
        appData.recentActivity = appData.recentActivity.slice(0, 10);
    }
    
    renderActivityFeed();
}

// Render Projects
function renderProjects() {
    console.log('Rendering projects...');
    const projectsGrid = document.getElementById('projects-grid');
    if (!projectsGrid) return;

    projectsGrid.innerHTML = appData.projects.map(project => {
        const teamAvatars = project.teamMembers.map(memberId => {
            const member = appData.teamMembers.find(m => m.id === memberId);
            return member ? `<img src="${member.avatar}" alt="${member.name}" class="team-avatar">` : '';
        }).join('');

        return `
            <div class="project-card">
                <div class="project-header">
                    <h3 class="project-title">${project.name}</h3>
                    <span class="project-priority ${project.priority.toLowerCase()}">${project.priority}</span>
                </div>
                <p class="project-description">${project.description}</p>
                <div class="project-progress">
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${project.progress}%"></div>
                    </div>
                    <div class="progress-text">${project.progress}% Complete</div>
                </div>
                <div class="project-team">
                    <div class="team-avatars">${teamAvatars}</div>
                    <span class="status status--${getStatusClass(project.status)}">${project.status}</span>
                </div>
                <div class="project-meta">
                    <span>Due: ${formatDate(project.dueDate)}</span>
                    <span>$${project.budget.toLocaleString()}</span>
                </div>
            </div>
        `;
    }).join('');
}

// Get Status Class
function getStatusClass(status) {
    const statusMap = {
        'Planning': 'info',
        'In Progress': 'warning',
        'Review': 'info',
        'Completed': 'success'
    };
    return statusMap[status] || 'info';
}

// Format Date
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

// Render Tasks (Kanban Board)
function renderTasks() {
    console.log('Rendering tasks...');
    const statusColumns = ['To Do', 'In Progress', 'Review', 'Done'];
    
    statusColumns.forEach(status => {
        const columnId = status.toLowerCase().replace(' ', '');
        const column = document.getElementById(`${columnId}-tasks`);
        if (!column) return;

        const tasksInColumn = appData.tasks.filter(task => task.status === status);
        
        column.innerHTML = tasksInColumn.map(task => {
            const assignee = appData.teamMembers.find(m => m.id === task.assigneeId);
            const project = appData.projects.find(p => p.id === task.projectId);
            
            return `
                <div class="task-card" draggable="true" data-task-id="${task.id}">
                    <div class="task-title">${task.title}</div>
                    <div class="task-description">${task.description}</div>
                    <div class="task-meta">
                        <span class="task-assignee">${assignee ? assignee.name : 'Unassigned'}</span>
                        <span class="task-due-date">${task.dueDate ? formatDate(task.dueDate) : ''}</span>
                    </div>
                    ${project ? `<div class="status status--info" style="margin-top: 8px;">${project.name}</div>` : ''}
                </div>
            `;
        }).join('');
    });
}

// Setup Drag and Drop
function setupDragAndDrop() {
    document.addEventListener('dragstart', function(e) {
        if (e.target.classList.contains('task-card')) {
            draggedTask = e.target.getAttribute('data-task-id');
            e.target.style.opacity = '0.5';
        }
    });

    document.addEventListener('dragend', function(e) {
        if (e.target.classList.contains('task-card')) {
            e.target.style.opacity = '1';
            draggedTask = null;
        }
    });

    document.querySelectorAll('.kanban-tasks').forEach(dropZone => {
        dropZone.addEventListener('dragover', function(e) {
            e.preventDefault();
            this.style.backgroundColor = 'var(--color-bg-1)';
        });

        dropZone.addEventListener('dragleave', function(e) {
            this.style.backgroundColor = '';
        });

        dropZone.addEventListener('drop', function(e) {
            e.preventDefault();
            this.style.backgroundColor = '';
            
            if (draggedTask) {
                const newStatus = this.closest('.kanban-column').getAttribute('data-status');
                updateTaskStatus(draggedTask, newStatus);
            }
        });
    });
}

// Update Task Status
function updateTaskStatus(taskId, newStatus) {
    const task = appData.tasks.find(t => t.id === taskId);
    if (task && task.status !== newStatus) {
        const oldStatus = task.status;
        task.status = newStatus;
        renderTasks();
        renderDashboard();
        
        const assignee = appData.teamMembers.find(m => m.id === task.assigneeId);
        addActivity(`${assignee ? assignee.name : 'Someone'} moved "${task.title}" from ${oldStatus} to ${newStatus}`, 'task_updated');
    }
}

// Render Team
function renderTeam() {
    console.log('Rendering team...');
    const teamGrid = document.getElementById('team-grid');
    if (!teamGrid) return;

    teamGrid.innerHTML = appData.teamMembers.map(member => {
        const lastActive = getTimeAgo(member.lastActive);
        
        return `
            <div class="team-card">
                <img src="${member.avatar}" alt="${member.name}" class="member-avatar">
                <h4 class="member-name">${member.name}</h4>
                <p class="member-role">${member.role}</p>
                <div class="member-stats">
                    <div class="stat-item">
                        <div class="stat-number">${member.tasksCompleted}</div>
                        <div class="stat-label">Tasks Completed</div>
                    </div>
                    <div class="stat-item">
                        <div class="stat-number">${member.currentProjects.length}</div>
                        <div class="stat-label">Active Projects</div>
                    </div>
                </div>
                <div class="member-last-active">Last active: ${lastActive}</div>
            </div>
        `;
    }).join('');
}

// Render Analytics
function renderAnalytics() {
    console.log('Rendering analytics...');
    renderRevenueChart();
    renderProjectStatusChart();
}

// Render Revenue Chart
function renderRevenueChart() {
    const ctx = document.getElementById('revenue-chart');
    if (!ctx) return;

    if (charts.revenue) {
        charts.revenue.destroy();
    }

    charts.revenue = new Chart(ctx, {
        type: 'line',
        data: {
            labels: appData.businessMetrics.monthlyData.map(d => d.month),
            datasets: [{
                label: 'Monthly Revenue',
                data: appData.businessMetrics.monthlyData.map(d => d.revenue),
                borderColor: '#1FB8CD',
                backgroundColor: 'rgba(31, 184, 205, 0.1)',
                tension: 0.4,
                fill: true
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: function(value) {
                            return '$' + (value / 1000) + 'K';
                        }
                    }
                }
            }
        }
    });
}

// Render Project Status Chart
function renderProjectStatusChart() {
    const ctx = document.getElementById('project-status-chart');
    if (!ctx) return;

    if (charts.projectStatus) {
        charts.projectStatus.destroy();
    }

    const statusCounts = appData.projects.reduce((acc, project) => {
        acc[project.status] = (acc[project.status] || 0) + 1;
        return acc;
    }, {});

    charts.projectStatus = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: Object.keys(statusCounts),
            datasets: [{
                data: Object.values(statusCounts),
                backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C', '#5D878F'],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            }
        }
    });
}