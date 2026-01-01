'use client';

import ProjectCard from '@/components/ProjectCard';
import ContactForm from '@/components/ContactForm';

const projects = [
  {
    id: 1,
    title: 'COASTAL RESIDENCE',
    location: 'MALIBU, CA',
    year: '2024',
    category: 'RESIDENTIAL',
    image: 'https://vlibe.ed572dd6eee07bf0fe307630be94c911.r2.cloudflarestorage.com/vlibe-storage/private/creator/cmje3o5kz001nulv406udlqog/default/beach_villa_1767242278013_q9ytuw.jpg?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=c9111b097a4c02624baf99f169dc85b9%2F20260101%2Fauto%2Fs3%2Faws4_request&X-Amz-Date=20260101T044004Z&X-Amz-Expires=604800&X-Amz-Signature=552077050e56f9d82b3ca6a48b6ef45e8ce7c5bc51ae6f6e26a5992b86562a22&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject'
  },
  {
    id: 2,
    title: 'OCEAN VIEW VILLA',
    location: 'BIG SUR, CA',
    year: '2024',
    category: 'RESIDENTIAL',
    image: 'https://vlibe.ed572dd6eee07bf0fe307630be94c911.r2.cloudflarestorage.com/vlibe-storage/private/creator/cmje3o5kz001nulv406udlqog/default/beach_villa_view_1767242259480_lxi6ly.jpg?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=c9111b097a4c02624baf99f169dc85b9%2F20260101%2Fauto%2Fs3%2Faws4_request&X-Amz-Date=20260101T044004Z&X-Amz-Expires=604800&X-Amz-Signature=e00bdb9f3946a8232efe4cbe58a7e90a033e4484bcc1f2c90fc82372c4bc27a3&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject'
  },
  {
    id: 3,
    title: 'BEACH HOUSE',
    location: 'CARMEL, CA',
    year: '2023',
    category: 'RESIDENTIAL',
    image: 'https://vlibe.ed572dd6eee07bf0fe307630be94c911.r2.cloudflarestorage.com/vlibe-storage/private/creator/cmje3o5kz001nulv406udlqog/default/home-modern-beach_villa_1767242242094_onzcf4.jpg?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=c9111b097a4c02624baf99f169dc85b9%2F20260101%2Fauto%2Fs3%2Faws4_request&X-Amz-Date=20260101T044004Z&X-Amz-Expires=604800&X-Amz-Signature=7a5eab1136ea24c80849adca08b60c4b888d12a8bea5e5ef8cf65401d32da4c5&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject'
  },
  {
    id: 4,
    title: 'GREEN HOUSE',
    location: 'PORTLAND, OR',
    year: '2023',
    category: 'RESIDENTIAL',
    image: 'https://vlibe.ed572dd6eee07bf0fe307630be94c911.r2.cloudflarestorage.com/vlibe-storage/private/creator/cmje3o5kz001nulv406udlqog/default/home-modern-green-01_1767242224959_vsr9w6.jpg?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=c9111b097a4c02624baf99f169dc85b9%2F20260101%2Fauto%2Fs3%2Faws4_request&X-Amz-Date=20260101T044004Z&X-Amz-Expires=604800&X-Amz-Signature=06ac54651cc11b1f37cd1e2432c2e18b18eea69872fc7ee1d40e30385a3c14bc&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject'
  },
  {
    id: 5,
    title: 'MODERN RESIDENCE',
    location: 'LOS ANGELES, CA',
    year: '2023',
    category: 'RESIDENTIAL',
    image: 'https://vlibe.ed572dd6eee07bf0fe307630be94c911.r2.cloudflarestorage.com/vlibe-storage/private/creator/cmje3o5kz001nulv406udlqog/default/home-modern-01_1767242206861_e4i8w3.jpg?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=c9111b097a4c02624baf99f169dc85b9%2F20260101%2Fauto%2Fs3%2Faws4_request&X-Amz-Date=20260101T044004Z&X-Amz-Expires=604800&X-Amz-Signature=77a3233a36d2d74707d0959553b70ab22958455a285b0115063526f79124956e&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject'
  },
  {
    id: 6,
    title: 'CORPORATE TOWER',
    location: 'SAN FRANCISCO, CA',
    year: '2024',
    category: 'COMMERCIAL',
    image: 'https://vlibe.ed572dd6eee07bf0fe307630be94c911.r2.cloudflarestorage.com/vlibe-storage/private/creator/cmje3o5kz001nulv406udlqog/default/skyscraper-commercial-06_1767242190124_dad51d.jpg?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=c9111b097a4c02624baf99f169dc85b9%2F20260101%2Fauto%2Fs3%2Faws4_request&X-Amz-Date=20260101T044004Z&X-Amz-Expires=604800&X-Amz-Signature=51d9473cbf6afeffc8730e1c51173384506dff500dc806b4de50c7bf33fb3a08&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject'
  },
  {
    id: 7,
    title: 'GLASS TOWER',
    location: 'NEW YORK, NY',
    year: '2024',
    category: 'COMMERCIAL',
    image: 'https://vlibe.ed572dd6eee07bf0fe307630be94c911.r2.cloudflarestorage.com/vlibe-storage/private/creator/cmje3o5kz001nulv406udlqog/default/skyscraper-commercial-05_1767242172692_ss3i25.jpg?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=c9111b097a4c02624baf99f169dc85b9%2F20260101%2Fauto%2Fs3%2Faws4_request&X-Amz-Date=20260101T044004Z&X-Amz-Expires=604800&X-Amz-Signature=337ae166016fda51f2b06b5a336c748b1a3f627f07526f7ada945c1cdc114ae1&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject'
  },
  {
    id: 8,
    title: 'URBAN CENTER',
    location: 'CHICAGO, IL',
    year: '2023',
    category: 'COMMERCIAL',
    image: 'https://vlibe.ed572dd6eee07bf0fe307630be94c911.r2.cloudflarestorage.com/vlibe-storage/private/creator/cmje3o5kz001nulv406udlqog/default/skyscraper-commercial-04_1767242154257_faqunu.jpg?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=c9111b097a4c02624baf99f169dc85b9%2F20260101%2Fauto%2Fs3%2Faws4_request&X-Amz-Date=20260101T044004Z&X-Amz-Expires=604800&X-Amz-Signature=3229f0f7063493fe99859438d60699364bf30e3d5324733be9f061d5da65568e&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject'
  },
  {
    id: 9,
    title: 'SKY PLAZA',
    location: 'SEATTLE, WA',
    year: '2023',
    category: 'COMMERCIAL',
    image: 'https://vlibe.ed572dd6eee07bf0fe307630be94c911.r2.cloudflarestorage.com/vlibe-storage/private/creator/cmje3o5kz001nulv406udlqog/default/skyscraper-commercial-03_1767242135865_ghdbyx.jpg?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=c9111b097a4c02624baf99f169dc85b9%2F20260101%2Fauto%2Fs3%2Faws4_request&X-Amz-Date=20260101T044004Z&X-Amz-Expires=604800&X-Amz-Signature=bbf925d27c98ff44b2ad985306b7c7be6cd977412114469c328c6f467ee4881a&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject'
  },
  {
    id: 10,
    title: 'METRO TOWER',
    location: 'BOSTON, MA',
    year: '2022',
    category: 'COMMERCIAL',
    image: 'https://vlibe.ed572dd6eee07bf0fe307630be94c911.r2.cloudflarestorage.com/vlibe-storage/private/creator/cmje3o5kz001nulv406udlqog/default/skyscraper-commercial-02_1767242117061_0edfis.jpg?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=c9111b097a4c02624baf99f169dc85b9%2F20260101%2Fauto%2Fs3%2Faws4_request&X-Amz-Date=20260101T044004Z&X-Amz-Expires=604800&X-Amz-Signature=a673a36953d9ddf29729beac3149aae8dcdd92437ebe78d087a31de9cfb253bc&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject'
  },
  {
    id: 11,
    title: 'APEX BUILDING',
    location: 'MIAMI, FL',
    year: '2022',
    category: 'COMMERCIAL',
    image: 'https://vlibe.ed572dd6eee07bf0fe307630be94c911.r2.cloudflarestorage.com/vlibe-storage/private/creator/cmje3o5kz001nulv406udlqog/default/skyscraper-commercial-01_1767242099326_evxf93.jpg?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=c9111b097a4c02624baf99f169dc85b9%2F20260101%2Fauto%2Fs3%2Faws4_request&X-Amz-Date=20260101T044004Z&X-Amz-Expires=604800&X-Amz-Signature=38bb180afaa6a204486dbafc4dbdc247e78004eda7f3a6a9a9da1fe8c4f11812&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject'
  }
];

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <section className="h-screen relative flex items-center justify-center border-b border-white/10">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-1/4 left-1/4 w-px h-1/2 bg-white/20" />
          <div className="absolute top-1/3 right-1/3 w-px h-1/3 bg-white/20" />
          <div className="absolute bottom-1/4 left-1/2 h-px w-1/3 bg-white/20" />
        </div>
        <div className="text-center z-10 px-4">
          <h1 className="text-7xl md:text-9xl font-light tracking-widest mb-8">
            ATELIER
          </h1>
          <p className="text-sm md:text-base tracking-[0.3em] text-white/60">
            ARCHITECTURE & DESIGN
          </p>
        </div>
      </section>

      {/* About Section */}
      <section className="py-32 px-4 md:px-8 border-b border-white/10">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-5xl md:text-6xl font-light mb-8 tracking-wide">
                PHILOSOPHY
              </h2>
              <div className="w-20 h-px bg-white mb-8" />
              <p className="text-white/60 leading-loose tracking-wide">
                We create spaces that transcend the ordinary. Our approach combines minimal aesthetics with functional excellence, resulting in architecture that speaks through silence and form.
              </p>
            </div>
            <div className="space-y-6 text-sm tracking-widest">
              <div className="border border-white/10 p-6">
                <div className="text-white/40 mb-2">FOUNDED</div>
                <div>2015</div>
              </div>
              <div className="border border-white/10 p-6">
                <div className="text-white/40 mb-2">LOCATION</div>
                <div>LOS ANGELES, CA</div>
              </div>
              <div className="border border-white/10 p-6">
                <div className="text-white/40 mb-2">PROJECTS</div>
                <div>150+ COMPLETED</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-32 px-4 md:px-8 border-b border-white/10">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-light mb-16 tracking-widest text-center">
            SELECTED WORKS
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-1">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-32 px-4 md:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-light mb-16 tracking-widest text-center">
            GET IN TOUCH
          </h2>
          <ContactForm />
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-16 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-12 mb-12">
            <div>
              <h3 className="text-2xl font-light mb-4 tracking-widest">ATELIER</h3>
              <p className="text-white/40 text-sm tracking-wide">
                Contemporary Architecture
              </p>
            </div>
            <div>
              <h4 className="text-sm tracking-widest mb-4 text-white/60">CONTACT</h4>
              <p className="text-white/40 text-sm">hello@atelier.studio</p>
              <p className="text-white/40 text-sm">+1 (555) 123-4567</p>
            </div>
            <div>
              <h4 className="text-sm tracking-widest mb-4 text-white/60">OFFICE</h4>
              <p className="text-white/40 text-sm">
                123 Design District<br />
                Los Angeles, CA 90013
              </p>
            </div>
          </div>
          <div className="text-center text-white/30 text-xs tracking-widest">
            2024 ATELIER. ALL RIGHTS RESERVED.
          </div>
        </div>
      </footer>
    </main>
  );
}
