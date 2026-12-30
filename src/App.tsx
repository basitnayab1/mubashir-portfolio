import { lazy, Suspense, useCallback, useEffect, useState, type ReactNode } from 'react';
import { AnimatePresence, LayoutGroup, MotionConfig, motion } from 'framer-motion';
import { mubashirViewerProfile, type ProfileId, type Project, type SectionId } from './data/portfolio';
import { SmoothScrollProvider, useSmoothScroll } from './hooks/smoothScroll';
import CustomCursor from './components/CustomCursor';
import OpeningSequence from './components/OpeningSequence';
import ProfileSelector from './components/ProfileSelector';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ContinueWatching from './components/ContinueWatching';
import Scene from './components/Scene';
import About from './components/About';
import Seasons from './components/Seasons';
import Originals from './components/Originals';
import Screenings from './components/Screenings';
import TopPicks from './components/TopPicks';
import Skills from './components/Skills';
import Achievements from './components/Achievements';
import ResumeSection from './components/ResumeViewer';
import DroneSection from './components/DroneSection';
import SupplyChainSection from './components/SupplyChainSection';
import BidComparison from './components/BidComparison';
import CommandMenu from './components/CommandMenu';
import FinalCTA from './components/FinalCTA';
import { EASE } from './components/fx';

// Overlays are only needed on demand — split them out of the first load.
const PlayIntro = lazy(() => import('./components/PlayIntro'));
const ProjectModal = lazy(() => import('./components/ProjectModal'));
const ResumeModal = lazy(() => import('./components/ResumeModal'));
const RecruiterViewModal = lazy(() => import('./components/RecruiterViewModal'));
const SupplierScorecard = lazy(() => import('./components/SupplierScorecard'));

type Stage = 'opening' | 'profiles' | 'home';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <SmoothScrollProvider>
        <Series />
      </SmoothScrollProvider>
    </MotionConfig>
  );
}

function Series() {
  const [stage, setStage] = useState<Stage>('home');
  const [profileId, setProfileId] = useState<ProfileId>('mubashir');
  const [playing, setPlaying] = useState(false);
  const [project, setProject] = useState<Project | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [recruiterOpen, setRecruiterOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const { scrollTo, lock, unlock } = useSmoothScroll();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && (e.key.toLowerCase() === 'k' || e.code === 'KeyK')) {
        e.preventDefault();
        e.stopPropagation();
        setCommandOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKey, { capture: true });
    return () => window.removeEventListener('keydown', onKey, { capture: true });
  }, []);

  const currentProfile = mubashirViewerProfile;
  const order = currentProfile.order;

  useEffect(() => {
    if (stage === 'home') return;
    lock();
    return unlock;
  }, [stage, lock, unlock]);

  const pickProfile = useCallback(
    (_id?: ProfileId) => {
      setProfileId('mubashir');
      if (stage !== 'home') {
        window.scrollTo(0, 0);
        setStage('home');
      } else {
        scrollTo(0, { offset: 0 });
      }
    },
    [stage, scrollTo],
  );

  useEffect(() => {
    document.title = `${currentProfile.fullName} — ${currentProfile.role}`;
  }, [currentProfile.fullName, currentProfile.role]);

  const closeIntro = useCallback(() => setPlaying(false), []);
  const closeProject = useCallback(() => setProject(null), []);
  const closeResume = useCallback(() => setResumeOpen(false), []);

  const sections: Record<SectionId, ReactNode> = {
    about: <About profileId={profileId} />,
    journey: <Seasons profileId={profileId} />,
    originals: <Originals profileId={profileId} onOpen={setProject} />,
    screenings: <Screenings profileId={profileId} />,
    picks: <TopPicks profileId={profileId} />,
    skills: <Skills profileId={profileId} />,
    moments: <Achievements profileId={profileId} />,
    story: <ResumeSection profileId={profileId} onView={() => setResumeOpen(true)} />,
  };

  return (
    <LayoutGroup>
      <div className="grain" aria-hidden />
      <CustomCursor />

      <AnimatePresence>
        {stage === 'opening' && <OpeningSequence key="opening" onDone={() => setStage('home')} />}
        {stage === 'profiles' && <ProfileSelector key="profiles" onPick={pickProfile} />}
      </AnimatePresence>

      {stage === 'home' && (
        <motion.div initial={{ opacity: 0, scale: 1.03, filter: 'blur(10px)' }} animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }} transition={{ duration: 1, ease: EASE }}>
          <Navbar order={order} profileId={profileId} onSwitch={pickProfile} onOpenCommand={() => setCommandOpen(true)} />
          <main>
            <Hero key={`hero-${profileId}`} onPlay={() => setPlaying(true)} onResume={() => setResumeOpen(true)} onRecruiterView={() => setRecruiterOpen(true)} profileId={profileId} />
            <ContinueWatching order={order} />
            <SupplyChainSection />
            <BidComparison />
            <Suspense fallback={null}>
              <SupplierScorecard />
            </Suspense>
            {order.map((id) => (
              <Scene key={`${profileId}-${id}`} id={id} className={id === 'originals' ? '!py-0 sm:!py-0' : ''}>
                {sections[id]}
              </Scene>
            ))}
            <DroneSection />
            <FinalCTA profileId={profileId} onReplay={() => setStage('opening')} />
          </main>
        </motion.div>
      )}

      <Suspense fallback={null}>
        <AnimatePresence>{playing && <PlayIntro key={`intro-${profileId}`} profileId={profileId} onClose={closeIntro} />}</AnimatePresence>
        <AnimatePresence>{project && <ProjectModal key="project" project={project} onClose={closeProject} onSwitch={setProject} />}</AnimatePresence>
        <AnimatePresence>{resumeOpen && <ResumeModal key={`resume-${profileId}`} profileId={profileId} onClose={closeResume} />}</AnimatePresence>
        <AnimatePresence>{recruiterOpen && <RecruiterViewModal key="recruiter" profileId={profileId} onClose={() => setRecruiterOpen(false)} />}</AnimatePresence>
        <AnimatePresence>
          {commandOpen && (
            <CommandMenu
              key="command"
              profileId={profileId}
              onClose={() => setCommandOpen(false)}
              onOpenRecruiter={() => setRecruiterOpen(true)}
            />
          )}
        </AnimatePresence>
      </Suspense>
    </LayoutGroup>
  );
}
