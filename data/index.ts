export const navItems = [
  { name: "Home", link: "/#home" },
  { name: "About", link: "/#about" },
  { name: "Skills", link: "/#skills" },
  { name: "Certificates", link: "/#certificates" },
  { name: "Projects", link: "/#projects" },
  { name: "Blog", link: "/blog" },
  { name: "Contact", link: "/#contact" },
];
export const gridItems = [
  {
    id: 1,
    title: "DevOps Engineer skilled in containerization, CI/CD pipelines, and Infrastructure as Code.",
    description: "My Philosophy",
    className: "lg:col-span-3 md:col-span-6 md:row-span-2",
    imgClassName: "w-full h-full opacity-60",
    titleClassName: "justify-end text-left",
    img: "/b1.svg",
    spareImg: "",
  },
  {
    id: 2,
    title: "Based in Cairo, Egypt. Highly flexible with global time zones.", 
    description: "",
    className: "lg:col-span-2 md:col-span-1 md:row-span-1",
    imgClassName: "",
    // التعديل هنا: استخدام top- بالسالب مع z-50 عشان يبقى فوق الكرة الأرضية ومرفوع لفوق
    titleClassName: "justify-start relative -top-50 md:-top-2 z-50", 
    img: "",
    spareImg: "",
  },
  {
    id: 3,
    title: "Solid foundation bridging Full-Stack Development with Cloud Native infrastructure.",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "/grid.svg",
    spareImg: "/b4.svg",
  },
];

export const projects = [
  {
    id: 1,
    title: "Online Boutique - GCP",
    des: "Deployed a highly available microservices architecture on GKE using Terraform and Terragrunt.",
    img: "/aws-infra.png", 
    iconLists: [
      "https://www.vectorlogo.zone/logos/google_cloud/google_cloud-icon.svg",
      "https://www.vectorlogo.zone/logos/kubernetes/kubernetes-icon.svg",
      "https://www.vectorlogo.zone/logos/terraformio/terraformio-icon.svg",
      "https://www.vectorlogo.zone/logos/gnu_bash/gnu_bash-icon.svg"
    ],
    link: "https://github.com/your-username/online-boutique",
  },
  {
    id: 2,
    title: "GitOps Infrastructure",
    des: "Developed a fully automated CI/CD infrastructure workflow leveraging ArgoCD and Atlantis.",
    img: "/aws-infra.png",
    iconLists: [
      "https://www.vectorlogo.zone/logos/argoprojio/argoprojio-icon.svg",
      "https://www.vectorlogo.zone/logos/terraformio/terraformio-icon.svg",
      "https://www.vectorlogo.zone/logos/git-scm/git-scm-icon.svg",
      "https://www.vectorlogo.zone/logos/docker/docker-icon.svg"
    ],
    link: "https://github.com/your-username/gitops-automation",
  },
  {
    id: 3,
    title: "Scalable Node.js App on EKS",
    des: "Containerized with Docker and hosted on Amazon EKS using Terraform, ArgoCD, and GitHub Actions.",
    img: "/aws-infra.png",
    iconLists: [
      "https://www.vectorlogo.zone/logos/amazon_aws/amazon_aws-icon.svg",
      "https://www.vectorlogo.zone/logos/kubernetes/kubernetes-icon.svg",
      "https://www.vectorlogo.zone/logos/docker/docker-icon.svg",
      "https://www.vectorlogo.zone/logos/nodejs/nodejs-icon.svg"
    ],
    link: "https://github.com/your-username/nodejs-eks",
  },
  {
    id: 4,
    title: "Python/Flask Deployment",
    des: "Flask Todo-app containerized with Docker and hosted on EKS using Terraform, Helm, and GitHub Actions.",
    img: "/aws-infra.png", // حطي صورة للمشروع بعدين
    iconLists: [
      "https://www.vectorlogo.zone/logos/python/python-icon.svg",
      "https://www.vectorlogo.zone/logos/amazon_aws/amazon_aws-icon.svg",
      "https://www.vectorlogo.zone/logos/docker/docker-icon.svg",
      "https://www.vectorlogo.zone/logos/kubernetes/kubernetes-icon.svg"
    ],
    link: "https://github.com/your-username/flask-deployment",
  }
];

export const technicalSkills = [
  {
    id: 1,
    title: "System Operations",
    desc: "Networking - Linux Administration - Git - Bash Scripting",
    className: "md:col-span-2",
    thumbnail: "/exp1.svg",
  },
  {
    id: 2,
    title: "Containerization",
    desc: "Docker - Kubernetes",
    className: "md:col-span-2",
    thumbnail: "/exp2.svg",
  },
  {
    id: 3,
    title: "Cloud Providers/Platforms",
    desc: "AWS - GCP - Azure",
    className: "md:col-span-2",
    thumbnail: "/exp3.svg",
  },
  {
    id: 4,
    title: "IaC",
    desc: "Terraform - Terragrunt - Ansible",
    className: "md:col-span-2",
    thumbnail: "/exp4.svg",
  },
   {
    id: 5,
    title: "CI/CD",
    desc: "GitHub Actions - ArgoCD - Jenkins",
    className: "md:col-span-2",
    thumbnail: "/exp4.svg",
  },
    {
    id: 6,
    title: "Database systems",
    desc: "MySQL - PostgreSQL - MongoDB",
    className: "md:col-span-2",
    thumbnail: "/exp4.svg",
  },
     {
    id: 7,
    title: "Monitoring",
    desc: "Prometheus - Grafana - ELK Stack",
    className: "md:col-span-2",
    thumbnail: "/exp4.svg",
  },
     {
    id: 8,
    title: "Backend Frameworks",
    desc: "Node.js - Python - Go",
    className: "md:col-span-2",
    thumbnail: "/exp4.svg",
  },
  
];

export const socialMedia = [
  {
    id: 1,
    img: "/git.svg",
    link: "https://github.com/gehadgkamel" 
  },
  {
    id: 2,
    img: "/credly.svg",
    link: "https://www.credly.com/users/gehadgkamel" 
  },
  {
    id: 3,
    img: "/link.svg",
    link: "https://www.linkedin.com/in/gehadgkamel/" 
  },
];    
