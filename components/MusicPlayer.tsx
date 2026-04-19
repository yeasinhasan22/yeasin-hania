'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BsPlay, BsPause, BsVolumeUp, BsVolumeMute, BsMusicNote } from 'react-icons/bs';

interface YouTubeTrack {
  name: string;
  videoId: string;
  artist: string;
}

interface MusicPlayerProps {
  tracks?: YouTubeTrack[];
}

export default function MusicPlayer({ tracks }: MusicPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [showPlayer, setShowPlayer] = useState(false);
  const [currentTrack, setCurrentTrack] = useState(0);
  const [volume, setVolume] = useState(70);
  const playerRef = useRef<any>(null);
  const [isReady, setIsReady] = useState(false);

  // Beautiful wedding and romantic music from YouTube
  const defaultTracks: YouTubeTrack[] = [
    {
      name: 'A Thousand Years',
      videoId: 'rtOvBOT6Xqc',
      artist: 'Christina Perri',
    },
    {
      name: 'Perfect',
      videoId: '2Vv-BfVoq4g',
      artist: 'Ed Sheeran',
    },
    {
      name: 'Canon in D',
      videoId: 'hOA-2vk1YkE',
      artist: 'Pachelbel',
    },
    {
      name: 'All of Me',
      videoId: '450p7goxZqg',
      artist: 'John Legend',
    },
    {
      name: 'Beautiful in White',
      videoId: 'Q8Gjky-Bk2Q',
      artist: 'Westlife',
    },
  ];

  const musicTracks = tracks || defaultTracks;

  // Load YouTube IFrame API
  useEffect(() => {
    if (!window.YT) {
      const tag = document.createElement('script');
      tag.src = 'https://www.youtube.com/iframe_api';
      const firstScriptTag = document.getElementsByTagName('script')[0];
      firstScriptTag.parentNode?.insertBefore(tag, firstScriptTag);

      tag.onload = () => {
        initializePlayer();
      };
    } else {
      initializePlayer();
    }

    return () => {
      if (playerRef.current) {
        playerRef.current.destroy();
      }
    };
  }, []);

  const initializePlayer = () => {
    if (window.YT) {
      playerRef.current = new window.YT.Player('youtube-player', {
        height: '0',
        width: '0',
        videoId: musicTracks[currentTrack].videoId,
        playerVars: {
          autoplay: 0,
          controls: 0,
          disablekb: 1,
          fs: 0,
          modestbranding: 1,
          rel: 0,
          listType: 'playlist',
          origin: window.location.origin,
        },
        events: {
          onReady: onPlayerReady,
          onStateChange: onPlayerStateChange,
        },
      });
    }
  };

  const onPlayerReady = (event: any) => {
    setIsReady(true);
    event.target.setVolume(volume);
    if (isMuted) {
      event.target.mute();
    }
  };

  const onPlayerStateChange = (event: any) => {
    if (event.data === window.YT.PlayerState.ENDED) {
      nextTrack();
    }
  };

  useEffect(() => {
    if (isReady && playerRef.current && playerRef.current.loadVideoById) {
      playerRef.current.loadVideoById(musicTracks[currentTrack].videoId);
      if (!isPlaying) {
        playerRef.current.pauseVideo();
      }
    }
  }, [currentTrack, isReady]);

  useEffect(() => {
    if (isReady && playerRef.current) {
      if (isPlaying) {
        playerRef.current.playVideo();
      } else {
        playerRef.current.pauseVideo();
      }
    }
  }, [isPlaying, isReady]);

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const toggleMute = () => {
    if (playerRef.current) {
      if (isMuted) {
        playerRef.current.unMute();
        playerRef.current.setVolume(volume);
      } else {
        playerRef.current.mute();
      }
      setIsMuted(!isMuted);
    }
  };

  const nextTrack = () => {
    setCurrentTrack((prev) => (prev + 1) % musicTracks.length);
  };

  const prevTrack = () => {
    setCurrentTrack((prev) => (prev - 1 + musicTracks.length) % musicTracks.length);
  };

  const handleVolumeChange = (newVolume: number) => {
    setVolume(newVolume);
    if (playerRef.current) {
      playerRef.current.setVolume(newVolume);
      if (newVolume > 0 && isMuted) {
        setIsMuted(false);
        playerRef.current.unMute();
      }
    }
  };

  return (
    <>
      {/* Hidden YouTube Player */}
      <div id="youtube-player" style={{ display: 'none' }}></div>

      {/* Floating Button */}
      <motion.div
        className="fixed bottom-6 right-6 z-40"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 3, duration: 0.5 }}
      >
        <motion.button
          onClick={() => setShowPlayer(!showPlayer)}
          className="w-14 h-14 rounded-full flex items-center justify-center shadow-lg"
          style={{
            background: 'linear-gradient(135deg, #8B9A7D 0%, #6B7A5D 100%)',
            boxShadow: '0 8px 25px rgba(139, 154, 125, 0.4)',
          }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <AnimatePresence mode="wait">
            {isPlaying ? (
              <motion.div
                key="pause"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <BsPause className="w-6 h-6 text-white" />
              </motion.div>
            ) : (
              <motion.div
                key="play"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <BsPlay className="w-6 h-6 text-white ml-1" />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>
      </motion.div>

      {/* Expanded Player */}
      <AnimatePresence>
        {showPlayer && (
          <motion.div
            className="fixed bottom-24 right-6 z-40"
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ duration: 0.3 }}
          >
            <div
              className="p-6 rounded-2xl shadow-2xl backdrop-blur-md"
              style={{
                background: 'rgba(255, 254, 248, 0.98)',
                border: '1px solid rgba(139, 154, 125, 0.3)',
                width: '320px',
              }}
            >
              {/* Header */}
              <div className="flex items-center gap-2 mb-4">
                <BsMusicNote className="w-5 h-5" style={{ color: '#8B9A7D' }} />
                <p
                  className="text-xs font-semibold tracking-wider uppercase"
                  style={{
                    color: '#8B9A7D',
                    fontFamily: 'Inter, sans-serif',
                  }}
                >
                  Now Playing
                </p>
              </div>

              {/* Track Info */}
              <div className="mb-4">
                <p
                  className="text-xl font-medium mb-1"
                  style={{
                    color: '#2C4C3B',
                    fontFamily: 'Playfair Display, serif',
                  }}
                >
                  {musicTracks[currentTrack]?.name}
                </p>
                <p
                  className="text-sm"
                  style={{
                    color: '#8B9A7D',
                    fontFamily: 'Inter, sans-serif',
                  }}
                >
                  {musicTracks[currentTrack]?.artist}
                </p>
              </div>

              {/* Controls */}
              <div className="flex items-center justify-center gap-4 mb-4">
                {/* Previous Track */}
                <motion.button
                  onClick={prevTrack}
                  className="p-2 rounded-full transition-colors"
                  style={{ color: '#8B9A7D' }}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M8.445 14.832A1 1 0 0010 14v-2.798l5.445 3.63A1 1 0 0017 14V6a1 1 0 00-1.555-.832L10 8.798V6a1 1 0 00-1.555-.832l-6 4a1 1 0 000 1.664l6 4z" />
                  </svg>
                </motion.button>

                {/* Play/Pause */}
                <motion.button
                  onClick={togglePlay}
                  className="w-14 h-14 rounded-full flex items-center justify-center"
                  style={{
                    background: 'linear-gradient(135deg, #8B9A7D 0%, #6B7A5D 100%)',
                    boxShadow: '0 4px 15px rgba(139, 154, 125, 0.3)',
                  }}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {isPlaying ? (
                    <BsPause className="w-7 h-7 text-white" />
                  ) : (
                    <BsPlay className="w-7 h-7 text-white ml-1" />
                  )}
                </motion.button>

                {/* Next Track */}
                <motion.button
                  onClick={nextTrack}
                  className="p-2 rounded-full transition-colors"
                  style={{ color: '#8B9A7D' }}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M4.555 5.168A1 1 0 003 6v8a1 1 0 001.555.832L10 11.202V14a1 1 0 001.555.832l6-4a1 1 0 000-1.664l-6-4A1 1 0 0010 6v2.798L4.555 5.168z" />
                  </svg>
                </motion.button>
              </div>

              {/* Volume Control */}
              <div className="mb-3">
                <div className="flex items-center gap-2">
                  <motion.button
                    onClick={toggleMute}
                    className="p-2 rounded-full transition-colors"
                    style={{ color: '#8B9A7D' }}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {isMuted ? (
                      <BsVolumeMute className="w-5 h-5" />
                    ) : (
                      <BsVolumeUp className="w-5 h-5" />
                    )}
                  </motion.button>

                  {/* Volume Slider */}
                  <div className="flex-1 h-1 rounded-full overflow-hidden"
                    style={{ background: 'rgba(139, 154, 125, 0.2)' }}
                  >
                    <motion.div
                      className="h-full rounded-full"
                      style={{ background: '#8B9A7D' }}
                      initial={{ width: 0 }}
                      animate={{ width: `${isMuted ? 0 : volume}%` }}
                      transition={{ duration: 0.2 }}
                    />
                  </div>

                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={volume}
                    onChange={(e) => handleVolumeChange(Number(e.target.value))}
                    className="w-20 opacity-0 absolute"
                    style={{ width: '80px' }}
                  />
                </div>
              </div>

              {/* Track Info */}
              <div className="text-center">
                <p
                  className="text-xs"
                  style={{
                    color: '#8B9A7D',
                    fontFamily: 'Inter, sans-serif',
                  }}
                >
                  Track {currentTrack + 1} of {musicTracks.length}
                </p>
              </div>

              {/* YouTube Credit */}
              <p
                className="text-[10px] text-center mt-3 opacity-60"
                style={{
                  color: '#8B9A7D',
                  fontFamily: 'Inter, sans-serif',
                }}
              >
                Music from YouTube
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
