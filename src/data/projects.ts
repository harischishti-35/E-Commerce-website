export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  image: string;
  githubUrl: string;
  demoUrl: string;
  featured: boolean;
  details?: string;
}

export const projects: Project[] = [
  {
    id: 'e-commerce-platform',
    title: 'E-Commerce Platform',
    description: 'A full-featured e-commerce platform with product management, cart functionality, and payment processing.',
    technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'Stripe API'],
    image: 'https://images.pexels.com/photos/5632402/pexels-photo-5632402.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    githubUrl: 'https://github.com',
    demoUrl: 'https://example.com',
    featured: true,
    details: 'This e-commerce platform provides a comprehensive solution for online stores. It includes features such as product catalog management, user authentication, shopping cart functionality, order processing, and Stripe payment integration. The admin dashboard offers analytics and inventory management tools.',
  },
  {
    id: 'ai-powered-analytics',
    title: 'Your Own GPT',
    description: 'Ask Questions about your documents and files using AI.',
    technologies: ['Python','RAG', 'LangChain','Vector Databases','TensorFlow.js'],
    image: 'https://images.pexels.com/photos/7567460/pexels-photo-7567460.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    githubUrl: 'https://github.com/harischishti-35/Your-own-GPT-Document-Assistant-',
    demoUrl: 'https://example.com',
    featured: true,
    details: 'This AI-powered analytics tool leverages advanced machine learning algorithms to provide insights from large datasets. It features data visualization, predictive analytics, and natural language processing capabilities. Users can upload their datasets and receive actionable insights through an intuitive interface.',
  },
  {
    id: 'social-networking-app',
    title: 'Social Networking App',
    description: 'Mobile-first social platform with real-time messaging, content sharing, and user connections.',
    technologies: ['React Native', 'Firebase', 'Redux', 'Socket.io'],
    image: 'https://images.pexels.com/photos/3184398/pexels-photo-3184398.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    githubUrl: 'https://github.com',
    demoUrl: 'https://example.com',
    featured: true,
    details: 'This social networking application allows users to connect with friends, share content, and communicate in real-time. It features a responsive design optimized for mobile devices, push notifications, and comprehensive privacy controls.',
  },
  {
    id: 'task-management-system',
    title: 'Task Management System',
    description: 'Collaborative project management tool with task tracking, team coordination, and progress analytics.',
    technologies: ['Vue.js', 'Express', 'MongoDB', 'Socket.io'],
    image: 'https://images.pexels.com/photos/7256694/pexels-photo-7256694.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    githubUrl: 'https://github.com',
    demoUrl: 'https://example.com',
    featured: false,
    details: 'This task management system helps teams organize work and track progress. It includes features like task assignment, due dates, priority levels, commenting, file attachments, and real-time collaboration. The dashboard provides insights into team productivity and project status.',
  },
  {
    id: 'fitness-tracking-app',
    title: 'Fitness Tracking App',
    description: 'Health and fitness application for workout tracking, nutrition monitoring, and progress visualization.',
    technologies: ['React Native', 'GraphQL', 'Node.js', 'MongoDB'],
    image: 'https://images.pexels.com/photos/4498362/pexels-photo-4498362.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    githubUrl: 'https://github.com',
    demoUrl: 'https://example.com',
    featured: false,
    details: 'This fitness application helps users track their health and exercise routines. It includes workout plans, nutrition logging, progress tracking with visual charts, and social features for connecting with other fitness enthusiasts. The app uses device sensors to monitor physical activity.',
  },
  {
    id: 'weather-forecast-app',
    title: 'Weather Forecast App',
    description: 'Weather application with location-based forecasts, historical data, and interactive weather maps.',
    technologies: ['React', 'Redux', 'OpenWeatherMap API', 'Leaflet.js'],
    image: 'https://images.pexels.com/photos/1118873/pexels-photo-1118873.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    githubUrl: 'https://github.com',
    demoUrl: 'https://example.com',
    featured: false,
    details: 'This weather application provides accurate forecasts with an intuitive interface. It features location-based weather data, 7-day forecasts, severe weather alerts, and interactive maps. Users can save favorite locations and receive notifications for weather changes.',
  },
];