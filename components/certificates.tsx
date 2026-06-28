import React from "react";

const certificates = [
  {
    title: "Certified Kubernetes Administrator (CKA)",
    issuer: "Linux Foundation",
    image: "/certs/cka.png",
  },
  {
    title: "Kubernetes and Cloud Native Associate (KCNA)",
    issuer: "Linux Foundation",
    image: "/certs/kcna.png",
  },
  {
    title: "Linux Foundation Certified IT Associate (LFCA)",
    issuer: "Linux Foundation",
    image: "/certs/lfca.png",
  },
  {
    title: "Microsoft Azure Fundamentals (AZ-900)",
    issuer: "Microsoft",
    image: "/certs/azure.png",
  },
  {
    title: "Certified Kubernetes Security Specialist (CKS)",
    issuer: "Linux Foundation",
    image: "/certs/cks.png",
    status: "In Progress",
  },
];

const Certificates = () => {
  return (
    <section className="w-full py-20" id="certificates">
      <div className="max-w-5xl mx-auto px-4 text-center">
        <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold text-purple">
          Certifications
        </h2>
      </div>

      {/* التعديل هنا: ضفنا px-5 و max-w-5xl mx-auto عشان نحجم العرض ونسييب مسافة من الجناب زي باقي السكاشن */}
     <div className="flex flex-wrap justify-center gap-4 lg:gap-8 mt-10 px-5 max-w-7xl mx-auto">
        {certificates.map((cert) => (
          <CertCard key={cert.title} cert={cert} />
        ))}
      </div>
    </section>
  );
};

export default Certificates;


const CertCard = ({
  cert,
}: {
  cert: {
    title: string;
    issuer: string;
    image: string;
    accent?: string;
    status?: string;
  };
}) => {
  return (
    // التعديل هنا: شيلنا الارتفاع الثابت h-[260px] وخليناها min-h-[280px] و h-auto عشان يتمدد براحته
    <div className="group relative overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/80 shadow-[0_0_15px_#CBACF9/20] transition-all duration-300 hover:-translate-y-1 hover:border-[#CBACF9]/50 w-full sm:w-[340px] min-h-[280px] sm:min-h-[370px] h-auto flex flex-col justify-center">
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-br from-slate-900 via-[#000319] to-[#000319] opacity-95" />
      <div className="absolute -top-8 left-1/2 h-44 w-44 -translate-x-1/2 rounded-full bg-gradient-to-r from-[#CBACF9] via-purple-600 to-purple-900 opacity-30 blur-3xl" />
      
      {/* خلينا الـ padding الداخلي متناسق عشان الكارت يتمدد براحته */}
      <div className="relative z-10 flex flex-col items-center justify-center px-4 sm:px-6 py-8 text-center">
        <div className="flex flex-col items-center">
          
          <div className="mx-auto mb-3 sm:mb-4 inline-flex h-20 w-20 sm:h-24 sm:w-24 items-center justify-center rounded-full bg-gradient-to-br from-slate-800 to-[#000319] border border-white/10 shadow-[0_0_30px_#CBACF9/40]">
            <img src={cert.image} alt={cert.title} className="h-12 w-12 sm:h-16 sm:w-16 object-contain" />
          </div>
          
          <h3 className="text-lg sm:text-xl font-semibold text-white">{cert.title}</h3>
          <p className="mt-1 sm:mt-2 text-xs sm:text-sm leading-6 text-slate-300">{cert.issuer}</p>
          
          {cert.status ? (
            <span className="mt-4 inline-flex rounded-full border border-[#CBACF9]/30 bg-purple-500/10 px-3 py-1 text-[10px] sm:text-xs uppercase tracking-[0.3em] text-[#CBACF9]">
              {cert.status}
            </span>
          ) : null}
        </div>
      </div>
    </div>
  );
};