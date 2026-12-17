import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import './JinFilm.css';

export function JinFilm({ children }: { children: ReactNode }) {
  const video = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const clip = video.current!;
    let visible = false;
    const sync = () => {
      if (!visible || document.hidden) {
        clip.pause();
        return;
      }
      clip.play().catch(() => {
        if (visible && !document.hidden && !clip.muted) {
          clip.muted = true;
          clip.play().catch(() => {});
        }
      });
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(clip);
    document.addEventListener('visibilitychange', sync);
    return () => {
      visible = false;
      observer.disconnect();
      document.removeEventListener('visibilitychange', sync);
      clip.pause();
    };
  }, []);

  return (
    <section className="jin-hero">
      <div className="jin-backdrop">
        <video ref={video} autoPlay muted={muted} playsInline loop
          aria-label="申椿品牌短片，山脊接上屋檐，地铁车窗掠过，公路上驶来一辆车，最后小船化作今字的一笔。配乐，无对白。"
          onVolumeChange={event => setMuted(event.currentTarget.muted)}>
          <source media="(max-width: 600px)" src="/brand/jin/hero-mobile.mp4" type="video/mp4" />
          <source
            media="(min-width: 1920px), (min-width: 1280px) and (min-resolution: 1.5dppx), (min-width: 960px) and (min-resolution: 2dppx)"
            src="/brand/jin/hero-uhd.mp4"
            type='video/mp4; codecs="av01.0.12M.10, mp4a.40.2"'
          />
          <source src="/brand/jin/hero-hd.mp4" type="video/mp4" />
        </video>
        <button type="button" aria-label={muted ? '开启声音' : '静音'}
          onClick={() => {
            const clip = video.current!;
            clip.muted = !clip.muted;
            if (clip.paused) clip.play().catch(() => { clip.muted = true; });
          }}>
          {muted ? <VolumeX size={20} /> : <Volume2 size={20} />}
        </button>
      </div>
      <div className="jin-copy">{children}</div>
    </section>
  );
}
