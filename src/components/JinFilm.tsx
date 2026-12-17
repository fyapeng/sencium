import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import type Hls from 'hls.js';
import './JinFilm.css';

const base = '/brand/jin/v7/';
declare const __FILM_HEADERS__: Record<string, string>;

export function JinFilm({ children }: { children: ReactNode }) {
  const video = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const clip = video.current!;
    let player: Hls | undefined;
    let disposed = false;
    let started = false;
    let visible = false;
    let fallback = false;
    const hints: HTMLLinkElement[] = [];
    const shouldPlay = () => visible && !document.hidden && !disposed;

    function play() {
      if (!shouldPlay() || !clip.paused) return;
      clip.play().catch(() => {
        if (shouldPlay() && clip.paused && !clip.muted) {
          clip.muted = true;
          clip.play().catch(() => {});
        }
      });
    }

    function useFile() {
      if (disposed || fallback) return;
      fallback = true;
      const position = clip.currentTime;
      player?.destroy();
      player = undefined;
      clip.src = matchMedia('(max-width: 600px)').matches
        ? '/brand/jin/hero-mobile.mp4' : base + 'fallback.mp4';
      if (position > 0) clip.currentTime = position;
      play();
    }

    async function start() {
      started = true;
      const av1 = window.MediaSource?.isTypeSupported('video/mp4; codecs="av01.0.12M.10,mp4a.40.2"');
      if (!av1 && clip.canPlayType('application/vnd.apple.mpegurl')) {
        clip.src = base + 'avc.m3u8';
        play();
        return;
      }
      // On long routes the round trip alone can consume most of a 3 s segment.
      // Overlap the first nine seconds with player startup on those routes.
      const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined;
      const distant = av1 && navigation && navigation.responseStart - navigation.requestStart > 1000;
      if (distant) {
        for (const part of ['00', '01', '02']) {
          const link = document.createElement('link');
          link.rel = 'preload';
          link.as = 'fetch';
          link.crossOrigin = 'anonymous';
          link.href = base + 'a1-' + part + '.m4s';
          link.fetchPriority = part === '00' ? 'high' : 'low';
          document.head.append(link);
          hints.push(link);
        }
      }
      const { default: Hls } = await import('hls.js/light');
      if (disposed || fallback) return;
      if (!Hls.isSupported()) return useFile();

      const connection = (navigator as Navigator & {
        connection?: { downlink?: number; saveData?: boolean };
      }).connection;
      const compact = clip.clientWidth <= 600 || connection?.saveData;
      // The fresh player chunk is a same-origin estimate. Ignore cached loads.
      const bundle = (performance.getEntriesByType('resource') as PerformanceResourceTiming[])
        .find(entry => entry.name.includes('/assets/hls.light-') && entry.transferSize > 0);
      const mbps = bundle && bundle.responseEnd > bundle.responseStart
        ? bundle.transferSize * 0.008 / (bundle.responseEnd - bundle.responseStart)
        : connection?.downlink;
      const low = distant || compact || (mbps ?? 10) < 3;
      player = new Hls({
        xhrSetup(xhr, url) {
          const header = __FILM_HEADERS__[new URL(url, location.href).pathname];
          if (header) xhr.open('GET', header);
        },
        startLevel: low ? 0 : 1,
        capLevelToPlayerSize: !distant,
        maxDevicePixelRatio: compact ? 1 : 2,
        lowLatencyMode: false,
        maxBufferLength: 12,
        maxMaxBufferLength: 15,
        backBufferLength: Infinity,
        abrBandWidthFactor: 0.8,
        abrBandWidthUpFactor: 0.65,
      });
      if (distant) {
        // Do not mistake cache hits for a fast connection. Sample the first
        // non-preloaded segment before letting the player raise quality.
        player.autoLevelCapping = 0;
        player.on(Hls.Events.FRAG_BUFFERED, (_, { frag }) => {
          if (player && frag.sn === 3 && !player.capLevelToPlayerSize) {
            player.autoLevelCapping = -1;
            player.capLevelToPlayerSize = true;
          }
        });
      }
      let failedSegments = 0;
      player.on(Hls.Events.FRAG_LOADED, () => { failedSegments = 0; });
      player.on(Hls.Events.ERROR, (_, data) => {
        if (data.details === Hls.ErrorDetails.FRAG_LOAD_ERROR) failedSegments++;
        if (data.fatal || failedSegments >= 2) useFile();
      });
      player.on(Hls.Events.MANIFEST_PARSED, () => {
        if (!shouldPlay()) player?.pauseBuffering();
        play();
      });
      player.attachMedia(clip);
      player.loadSource(base + (av1 ? 'av1.m3u8' : 'avc.m3u8'));
    }

    function sync() {
      if (!shouldPlay()) {
        clip.pause();
        player?.pauseBuffering();
      } else if (!started) {
        start().catch(useFile);
      } else {
        player?.resumeBuffering();
        play();
      }
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(clip);
    clip.addEventListener('error', useFile);
    document.addEventListener('visibilitychange', sync);
    return () => {
      disposed = true;
      observer.disconnect();
      hints.forEach(link => link.remove());
      document.removeEventListener('visibilitychange', sync);
      clip.removeEventListener('error', useFile);
      clip.pause();
      player?.destroy();
      clip.removeAttribute('src');
      clip.load();
    };
  }, []);

  return (
    <section className="jin-hero">
      <div className="jin-backdrop">
        <video ref={video} muted={muted} playsInline loop
          aria-label="申椿品牌短片，山脊接上屋檐，地铁车窗掠过，公路上驶来一辆车，最后小船化作今字的一笔。配乐，无对白。"
          onVolumeChange={event => setMuted(event.currentTarget.muted)} />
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
