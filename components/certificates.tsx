"use client";
import React from "react";
import { transformDriveLink } from "../lib/utils";

const certificates = [
  {
    title: "AWS Certified Solutions Architect – Associate",
    issuer: "Amazon Web Services",
    image: "/certs/aws-saa.png",
    href: "https://www.credly.com/badges/ea25ba74-d04b-4e7e-aa20-f6173bbe8c69/public_url",
  },
  {
    title: "Certified Kubernetes Administrator (CKA)",
    issuer: "Linux Foundation",
    image: "/certs/cka.png",
    href: "https://www.credly.com/badges/f203c654-afa6-471e-9034-6a86387e6705/public_url",
  },
  {
    title: "Kubernetes and Cloud Native Associate (KCNA)",
    issuer: "Linux Foundation",
    image: "/certs/kcna.png",
    href: "https://www.credly.com/badges/cf12e08d-6878-4c24-aa3c-d8dd8531d11e/public_url",
  },
  {
    title: "Linux Foundation Certified IT Associate (LFCA)",
    issuer: "Linux Foundation",
    image: "/certs/lfca.png",
    href: "https://www.credly.com/badges/113a7ab2-df48-4bcf-8862-940efc5cf6e9/public_url",
  },
  {
    title: "Microsoft Azure Fundamentals (AZ-900)",
    issuer: "Microsoft",
    image: "/certs/azure.png",
    href: "https://learn.microsoft.com/api/credentials/share/en-us/GehadGamalkamel/E64977E92F9BDCF3?sharingId=5316A9871B88141C",
  },
  {
    title: "Certified Kubernetes Security Specialist (CKS)",
    issuer: "Linux Foundation",
    image: "/certs/cks.png",
    status: "In Progress",
  }
];

const Certificates = () => {
  return (
    <section className="w-full py-20" id="certificates">
      <div className="max-w-5xl mx-auto px-4 text-center">
        <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold text-purple">
          Certifications
        </h2>
      </div>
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
    href?: string;
  };
}) => {
  const CardContent = (
    <>
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-br from-slate-900 via-[#000319] to-[#000319] opacity-95" />
      <div className="absolute -top-8 left-1/2 h-44 w-44 -translate-x-1/2 rounded-full bg-gradient-to-r from-[#CBACF9] via-purple-600 to-purple-900 opacity-30 blur-3xl" />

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
    </>
  );

  if (!cert.href) {
    return (
      <div className="group relative overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/80 shadow-[0_0_15px_#CBACF9/20] transition-all duration-300 hover:-translate-y-1 hover:border-[#CBACF9]/50 w-full sm:w-[340px] min-h-[280px] sm:min-h-[370px] h-auto flex flex-col justify-center">
        {CardContent}
      </div>
    );
  }

  const [hovered, setHovered] = React.useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => {
          if (cert.href && typeof window !== "undefined") {
            const url = transformDriveLink(cert.href);
            window.open(url, "_blank", "noopener,noreferrer");
          }
        }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
        aria-label={`Open ${cert.title}`}
        className="group relative overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/80 shadow-[0_0_15px_#CBACF9/20] transition-all duration-300 hover:-translate-y-1 hover:border-[#CBACF9]/50 w-full sm:w-[340px] min-h-[280px] sm:min-h-[370px] h-auto flex flex-col justify-center block text-decoration-none text-left">
        {CardContent}
      </button>

      {hovered && cert.href && (
        <div className="fixed left-0 right-0 bottom-6 flex justify-center z-50 pointer-events-none">
          <div className="max-w-3xl px-4 py-2 rounded bg-black/85 text-white text-sm truncate">
            {transformDriveLink(cert.href)}
          </div>
        </div>
      )}
    </>
  );
};