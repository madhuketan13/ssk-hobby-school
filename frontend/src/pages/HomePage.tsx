import { Link } from 'react-router-dom';
import { ArrowRight, GraduationCap, Music4, PersonStanding } from 'lucide-react';
import { useCourses } from '@hooks/useCourses';
import { CourseType } from '@types';
import NotebookPage from '@components/NotebookPage';
import rehearsalRoom from './rehearsal-room.svg';

const departments = [
  { title: 'Music courses', type: CourseType.MUSIC, names: ['Veena', 'Guitar', 'Keyboard'], Icon: Music4 },
  { title: 'Dance courses', type: CourseType.DANCE, names: ['Bharatanatyam', 'Kuchipudi', 'Western Dance'], Icon: PersonStanding },
];

export function HomePage() {
  const { courses } = useCourses();
  return (
    <NotebookPage section="School prospectus">
      <div className="desk-columns">
        <section className="desk-intro">
          <p className="desk-tag">The school notebook</p>
          <h1>Sri Sai Krupa<span className="ink-stop">.</span></h1>
          <p className="desk-copy">A music, dance &amp; hobby school for all ages. Explore six art forms, from the strings of the veena to the steps of Kuchipudi.</p>
          <div className="inline-actions">
            <Link to="/register" className="sheet-submit">Register now <ArrowRight size={17} /></Link>
            <Link to="/login" className="ink-link">Sign in</Link>
          </div>
        </section>
        <aside className="paper-sheet">
          <div className="sheet-index"><span>Field notes</span><span>No. 01</span></div>
          <figure className="my-5">
            <img className="block h-auto w-full opacity-85" src={rehearsalRoom} width="640" height="364" alt="Illustration of three dancers rehearsing together beside a student playing the keyboard." />
            <figcaption className="mt-2 text-xs">Fig. 01 / Dance &amp; keyboard practice</figcaption>
          </figure>
          <p className="text-xl font-bold">All ages welcome.</p>
          <p className="sheet-register">Age should never stop passion.</p>
        </aside>
      </div>

      {departments.map(({ title, type, names, Icon }, group) => (
        <section key={type} className="prospectus">
          <div className="sheet-index mb-4"><span>Course catalogue</span><span>Section 0{group + 1}</span></div>
          <h2>{title}</h2>
          <div className="catalog-grid">
            {names.map((name, i) => {
              const course = courses.find((item) => item.type === type && item.name === name);
              return (
                <article key={name} className="catalog-card">
                  <div className="sheet-index"><span>Study 0{group * 3 + i + 1}</span><Icon size={18} aria-hidden="true" /></div>
                  <h3>{name}</h3>
                  <p className="desk-copy text-sm">{course?.description || (group === 0 ? 'Learn from expert instructors.' : 'Explore traditional and modern techniques.')}</p>
                  {course && <p className="mt-4 font-bold">₹{course.fees}/month</p>}
                  {['Guitar', 'Keyboard'].includes(name) && <p className="mt-4 inline-flex items-center gap-2 text-sm"><GraduationCap size={16} /> Trinity certification</p>}
                </article>
              );
            })}
          </div>
        </section>
      ))}

      <div className="prospectus catalog-grid">
        <section className="paper-sheet">
          <p className="desk-tag mb-4">Certification</p>
          <h2>Trinity College London</h2>
          <p className="desk-copy mt-4">Prepare for internationally recognized certifications in keyboard and guitar.</p>
        </section>
        <section className="paper-sheet">
          <p className="desk-tag mb-4">Stage experience</p>
          <h2>Our performances</h2>
          <p className="desk-copy mt-4">Our students perform at cultural programs and competitions across Hyderabad, and travel beyond the city for performances.</p>
        </section>
      </div>
      <section className="prospectus">
        <h2>Ready to begin?</h2>
        <div className="inline-actions"><Link to="/register" className="sheet-submit">Register today <ArrowRight size={17} /></Link></div>
      </section>
    </NotebookPage>
  );
}

export default HomePage;
