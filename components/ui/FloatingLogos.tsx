// @ts-nocheck
"use client";
import React from "react";
import { motion } from "framer-motion";

const logos = [
  { src: "https://www.vectorlogo.zone/logos/docker/docker-icon.svg", alt: "Docker" },
  { src: "https://www.vectorlogo.zone/logos/python/python-icon.svg", alt: "Python" },
  { src: "https://www.vectorlogo.zone/logos/gnu_bash/gnu_bash-icon.svg", alt: "Bash" },
  { src: "https://www.vectorlogo.zone/logos/nodejs/nodejs-icon.svg", alt: "Node.js" },
  { src: "https://www.vectorlogo.zone/logos/terraformio/terraformio-icon.svg", alt: "Terraform" },
  { src: "https://www.vectorlogo.zone/logos/mongodb/mongodb-icon.svg", alt: "MongoDB" },
  { src: "https://www.vectorlogo.zone/logos/prometheusio/prometheusio-icon.svg", alt: "Prometheus" },
  { src: "https://www.vectorlogo.zone/logos/git-scm/git-scm-icon.svg", alt: "Git" },
  { src: "https://www.vectorlogo.zone/logos/kubernetes/kubernetes-icon.svg", alt: "Kubernetes" },
  { src: "https://www.vectorlogo.zone/logos/linux/linux-icon.svg", alt: "Linux" },
  { src: "https://www.vectorlogo.zone/logos/amazon_eks/amazon_eks-icon.svg", alt: "EKS" },
  { src: "https://www.vectorlogo.zone/logos/golang/golang-icon.svg", alt: "Go" },
  { src: "https://www.vectorlogo.zone/logos/microsoft_azure/microsoft_azure-icon.svg", alt: "Azure" },
  { src: "https://www.vectorlogo.zone/logos/argoprojio/argoprojio-icon.svg", alt: "ArgoCD" },
  { src: "https://www.vectorlogo.zone/logos/google_cloud/google_cloud-icon.svg", alt: "GCP" },
  { src: "https://www.vectorlogo.zone/logos/postgresql/postgresql-icon.svg", alt: "PostgreSQL" },
  { src: "https://www.vectorlogo.zone/logos/grafana/grafana-icon.svg", alt: "Grafana" },
  { src: "https://www.vectorlogo.zone/logos/amazon_aws/amazon_aws-icon.svg", alt: "AWS" },
  { src: "https://www.vectorlogo.zone/logos/ansible/ansible-icon.svg", alt: "Ansible" },
  { src: "https://www.vectorlogo.zone/logos/jenkins/jenkins-icon.svg", alt: "Jenkins" },
  { src: "https://www.vectorlogo.zone/logos/mysql/mysql-icon.svg", alt: "MySQL" },
];

const FloatingLogos = () => {
  const totalLogos = logos.length;

  return (
    // خلينا الـ div ده يغطي مساحة الصورة بالكامل ويكون الـ Center بتاعها
    <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none">
      {logos.map((logo, index) => {
        // 1. تقسيم الـ 360 درجة بالتساوي على عدد اللوجوهات عشان ما يلزقوش في بعض
        const angle = (index / totalLogos) * 360;

        // تحويل الزاوية من درجات لـ Radians عشان دوال الـ Math تفهمها
        const angleRad = (angle * Math.PI) / 180;

        // 2. مسافة عشوائية بس (آمنة) بعيد عن صورتك
        // صورتك نص قطرها تقريباً 128 بيكسل، فهنخلي اللوجوهات تبعد من 160 لـ 240 بيكسل
        const radius = 220 + Math.random() * 30;
        // 3. حساب مكان كل لوجو بالظبط (X للعرص، و Y للطول)
        const x = Math.cos(angleRad) * radius;
        const y = Math.sin(angleRad) * radius;

        // حجم عشوائي لكل لوجو
        const randomSize = Math.floor(Math.random() * 30 + 35);

        return (
          <motion.div
            key={index}
            className="absolute bg-[#10132E]/80 border border-purple-500/20 rounded-full p-2 backdrop-blur-md flex items-center justify-center shadow-[0_0_15px_rgba(168,85,247,0.15)]"
            style={{
              // السحر كله هنا: بنبدأ من النص (50%) وبنزود الـ X والـ Y
              left: `calc(70% + ${x}px)`,
              top: `calc(50% + ${y}px)`,
              width: `${randomSize}px`,
              height: `${randomSize}px`,
              // عشان اللوجو يتسنتر بالظبط على النقطة بتاعته
              marginLeft: `-${randomSize / 2}px`,
              marginTop: `-${randomSize / 2}px`,
              opacity: Math.random() * 0.4 + 0.5,
            }}
            animate={{
              // حركة طفو خفيفة جداً في مكانهم عشان يبانوا طايرين مش ثابتين
              y: [0, Math.random() * 20 - 7.5, 0],
              x: [0, Math.random() * 20 - 7.5, 0],
            }}
            transition={{
              duration: Math.random() * 5 + 6, // حركة هادية مريحة للعين
              repeat: Infinity,
              repeatType: "mirror",
              ease: "easeInOut",
              delay: index * 0.1,
            }}
          >
            <img src={logo.src} alt={logo.alt} className="w-full h-full object-contain" />
          </motion.div>
        );
      })}
    </div>
  );
};

export default FloatingLogos;