import { ResilientImage } from './ResilientImage';

export interface CampusPhoto {
  src: string;
  alt: string;
  caption: string;
  isPoster?: boolean;
}

const FEATURED_BATCH_PHOTOS: CampusPhoto[] = [
  {
    src: '/assets/aistudio/unnamed__6__65b0064a.jpg',
    alt: 'Students batch group photo at Himalyan Computer Institute, Banjarawala, Dehradun',
    caption: 'Student Batch · Banjarawala Campus',
  },
  {
    src: '/assets/aistudio/unnamed__7__00e3e91a.jpg',
    alt: 'Classroom group photo in front of Himalyan Computer Institute course board',
    caption: 'Regular Training Batch · Dehradun',
  },
  {
    src: '/assets/aistudio/unnamed__3__c9935a4f.jpg',
    alt: 'English Speaking and Group Discussion classroom session at Himalyan Computer Institute',
    caption: 'Spoken English & Group Discussion Session',
  },
  {
    src: '/assets/aistudio/unnamed__2__a96e100d.jpg',
    alt: 'Public speaking and interview preparation batch at Himalyan Computer Institute',
    caption: 'Public Speaking & Interview Practice',
  },
];

const CERTIFIED_STUDENT_PHOTOS: CampusPhoto[] = [
  {
    src: '/assets/aistudio/unnamed__15__ad27aa2e.jpg',
    alt: 'Student holding two Certificates of Completion at Himalyan Computer Institute',
    caption: 'Dual Course Certification',
  },
  {
    src: '/assets/aistudio/unnamed__14__5bae9eba.jpg',
    alt: 'Student holding Tally with GST Certificate of Completion',
    caption: 'Tally with GST Graduate',
  },
  {
    src: '/assets/aistudio/unnamed__12__0c9410ad.jpg',
    alt: 'Student holding Basic Computer Certificate of Completion',
    caption: 'Basic Computer Graduate',
  },
  {
    src: '/assets/aistudio/unnamed__11__5d0b6af6.jpg',
    alt: 'Graduate holding Certificate of Completion in front of course board',
    caption: 'Certified Office Trainee',
  },
  {
    src: '/assets/aistudio/unnamed__10__d971e6f1.jpg',
    alt: 'Student holding Advanced Excel Certificate of Completion',
    caption: 'Advanced Excel Certified',
  },
  {
    src: '/assets/aistudio/unnamed__9__16abd2de.jpg',
    alt: 'Two students holding Certificates of Completion together',
    caption: 'Batch Certificate Ceremony',
  },
  {
    src: '/assets/aistudio/unnamed__5__14183784.jpg',
    alt: 'Graduate holding certificate in front of Himalyan Computer Institute banner',
    caption: 'Skill Certification',
  },
  {
    src: '/assets/aistudio/unnamed__1__1574eca5.jpg',
    alt: 'Student holding Himalyan Computer Institute handbook',
    caption: 'Enrolled Learner · Dehradun',
  },
  {
    src: '/assets/aistudio/unnamed_371e42e1.jpg',
    alt: 'Two students in formal blazer uniform holding Certificates of Completion',
    caption: 'Career Track Certification',
  },
  {
    src: '/assets/aistudio/unnamed_de8b3f59.png',
    alt: 'Himalyan Computer Institute top courses brochure poster',
    caption: 'Top Career Courses Overview',
    isPoster: true,
  },
];

export function CampusGallery() {
  return (
    <section id="gallery" className="py-16 lg:py-20 bg-white border-b border-slate-200">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="text-sm font-medium text-[#1D4ED8] mb-2">
            04. Campus Life &amp; Certified Students
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance">
            Batches, Spoken English sessions &amp; certified graduates
          </h2>
          <p className="text-base text-slate-600 mt-2 max-w-[62ch]">
            Real classroom batches, group discussions, and certificate distributions at our
            Banjarawala, Dehradun center.
          </p>
        </div>

        {/* Row 1: Classroom & Batch Photos (4 columns) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          {FEATURED_BATCH_PHOTOS.map((photo) => (
            <figure
              key={photo.src}
              className="border border-slate-200 rounded-xl overflow-hidden bg-slate-50"
            >
              <div className="aspect-[4/3] overflow-hidden bg-slate-100">
                <ResilientImage
                  src={photo.src}
                  alt={photo.alt}
                  fallbackTitle={photo.caption}
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <figcaption className="px-3.5 py-2.5 text-xs font-medium text-slate-700 border-t border-slate-200 bg-white">
                {photo.caption}
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Row 2: Certified Graduates & Course Poster (5 columns on desktop) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">
          {CERTIFIED_STUDENT_PHOTOS.map((photo) => (
            <figure
              key={photo.src}
              className="border border-slate-200 rounded-xl overflow-hidden bg-slate-50"
            >
              <div className="aspect-[3/4] overflow-hidden bg-slate-100">
                <ResilientImage
                  src={photo.src}
                  alt={photo.alt}
                  fallbackTitle={photo.caption}
                  className={
                    photo.isPoster
                      ? 'w-full h-full object-contain bg-white'
                      : 'w-full h-full object-cover object-top'
                  }
                />
              </div>
              <figcaption className="px-3 py-2 text-xs font-medium text-slate-700 border-t border-slate-200 bg-white truncate">
                {photo.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
