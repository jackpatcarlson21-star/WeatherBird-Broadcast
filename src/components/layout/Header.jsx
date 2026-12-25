import React, { useState, useEffect } from 'react';
import { Play, Pause, MapPin, Volume2, VolumeX, Radio, Settings } from 'lucide-react';
import { DARK_BLUE, NAVY_BLUE, BRIGHT_CYAN, IS_CHRISTMAS } from '../../utils/constants';

// Heights for the icicle row hanging off the header's bottom edge.
const ICICLE_HEIGHTS = [10, 16, 8, 20, 12, 18, 9, 14, 22, 11, 17, 8, 15, 19, 10, 13, 21, 9, 16, 12];
const ICICLE_HEIGHTS_MOBILE = [10, 18, 9, 22, 12, 19, 8, 16, 11, 20];

const getHeaderGradient = (weatherCode, night, sunrise, sunset, currentTime) => {
  // Check for golden hour (within 45 minutes of sunrise/sunset)
  if (sunrise && sunset && currentTime) {
    const now = currentTime.getTime();
    const sunriseTime = new Date(sunrise).getTime();
    const sunsetTime = new Date(sunset).getTime();
    const goldenWindow = 45 * 60 * 1000; // 45 minutes in ms

    if (Math.abs(now - sunriseTime) < goldenWindow) {
      return 'linear-gradient(to bottom, #4C1D95, #F97316)'; // purple to orange (sunrise)
    }
    if (Math.abs(now - sunsetTime) < goldenWindow) {
      return 'linear-gradient(to bottom, #4C1D95, #D97706)'; // purple to amber (sunset)
    }
  }

  // Night
  if (night) {
    return 'linear-gradient(to bottom, #020617, #0A0F1E)'; // very deep navy
  }

  // Weather-based gradients
  if (weatherCode >= 95) {
    return 'linear-gradient(to bottom, #1E1038, #0D0A1A)'; // deep purple (storms)
  }
  if ((weatherCode >= 51 && weatherCode <= 67) || (weatherCode >= 80 && weatherCode <= 82)) {
    return 'linear-gradient(to bottom, #1E3A5F, #0A1929)'; // muted blue (rain)
  }
  if (weatherCode === 0) {
    return 'linear-gradient(to bottom, #0A3D6B, #001A33)'; // brighter blue (clear day)
  }

  // Default
  return `linear-gradient(to bottom, ${DARK_BLUE}, ${NAVY_BLUE})`;
};

const Header = ({
  locationName,
  onLocationClick,
  timezone,
  isPlaying,
  toggleMusic,
  volume,
  setVolume,
  autoCycle,
  setAutoCycle,
  night,
  weatherCode,
  sunrise,
  sunset,
  isTracking,
  onSettingsClick,
}) => {
  // Local clock state - ticks every second without re-rendering the parent tree
  const [localTime, setLocalTime] = useState(new Date());
  useEffect(() => {
    const tick = setInterval(() => setLocalTime(new Date()), 1000);
    return () => clearInterval(tick);
  }, []);

  const timeOptions = { hour: 'numeric', minute: '2-digit', second: '2-digit' };
  const dateOptions = { weekday: 'short', month: 'short', day: 'numeric' };

  if (timezone) {
    timeOptions.timeZone = timezone;
    dateOptions.timeZone = timezone;
  }

  const headerGradient = getHeaderGradient(weatherCode, night, sunrise, sunset, localTime);

  return (
    <header
      className="p-4 flex justify-between items-center min-h-20 sm:h-20 shrink-0 shadow-neon-lg z-10 relative"
      style={{
        background: headerGradient,
        borderBottom: `4px solid ${BRIGHT_CYAN}`,
        transition: 'background 2s ease',
      }}
    >
      {IS_CHRISTMAS && (
        <>
          <div className="flex sm:hidden absolute left-0 right-0 bottom-0 items-start justify-between px-1 pointer-events-none" style={{ transform: 'translateY(100%)' }}>
            {ICICLE_HEIGHTS_MOBILE.map((h, i) => (
              <span
                key={i}
                style={{
                  width: '7px',
                  height: `${h}px`,
                  background: 'linear-gradient(to bottom, rgba(255,255,255,0.9), rgba(165,224,255,0.3))',
                  clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                }}
              />
            ))}
          </div>
          <div className="hidden sm:flex absolute left-0 right-0 bottom-0 items-start justify-between px-1 pointer-events-none" style={{ transform: 'translateY(100%)' }}>
            {ICICLE_HEIGHTS.map((h, i) => (
              <span
                key={i}
                style={{
                  width: '7px',
                  height: `${h}px`,
                  background: 'linear-gradient(to bottom, rgba(255,255,255,0.9), rgba(165,224,255,0.3))',
                  clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                }}
              />
            ))}
          </div>
        </>
      )}
      <div className="flex flex-col">
        <div className="flex items-center gap-3 flex-wrap">
          <h1 className="text-3xl sm:text-4xl font-bold text-white tracking-widest font-vt323">WEATHERBIRD</h1>
          {isTracking && (
            <span className="gps-badge flex items-center gap-1.5 px-2 py-0.5 rounded text-xs font-bold tracking-wider border border-green-500/60 bg-green-900/40 text-green-300 shrink-0">
              <span className="gps-dot w-2 h-2 rounded-full bg-green-500" />
              GPS
            </span>
          )}
          {IS_CHRISTMAS && (
            <span
              className="xmas-badge flex items-center gap-1 px-2 py-0.5 rounded text-xs font-bold tracking-wider border shrink-0"
              style={{ borderColor: '#ff3b3b', background: 'rgba(0,0,0,0.35)', color: '#fecaca' }}
            >
              <span className="sm:hidden">🎄</span>
              <span className="hidden sm:inline">🎄 HOLIDAY BROADCAST</span>
            </span>
          )}
        </div>
        <div className="flex items-center gap-2 text-cyan-300 font-vt323 text-lg">
          <MapPin size={16} /> <span className="truncate max-w-56">{locationName}</span>
        </div>
      </div>
      <style>{`
        @keyframes gps-pulse {
          0%, 100% { opacity: 1; box-shadow: 0 0 0 0 rgba(34, 197, 94, 0.7); }
          50% { opacity: 0.4; box-shadow: 0 0 0 4px rgba(34, 197, 94, 0); }
        }
        .gps-dot {
          animation: gps-pulse 1.5s ease-in-out infinite;
        }
        .gps-badge {
          text-shadow: 0 0 6px rgba(34, 197, 94, 0.5);
        }
        @keyframes xmasBadgePulse {
          0%, 100% { border-color: #ff3b3b; box-shadow: 0 0 6px 1px rgba(255, 59, 59, 0.5); }
          50% { border-color: #22c55e; box-shadow: 0 0 6px 1px rgba(34, 197, 94, 0.5); }
        }
        .xmas-badge {
          animation: xmasBadgePulse 3s ease-in-out infinite;
        }
      `}</style>
      <div className="flex items-center gap-2 sm:gap-5">
        {/* Auto-Cycle Button */}
        <button
          onClick={() => setAutoCycle(!autoCycle)}
          className={`p-2 rounded-full transition shadow-md shrink-0 ${autoCycle ? 'bg-cyan-600' : 'bg-white/10 hover:bg-white/20'}`}
          style={{ border: `1px solid ${BRIGHT_CYAN}` }}
          title={autoCycle ? 'Stop Auto-Cycle' : 'Start Auto-Cycle'}
        >
          <Radio size={18} className={autoCycle ? 'text-white animate-pulse' : 'text-cyan-400'} />
        </button>

        {/* Music Controls */}
        <div className="hidden sm:flex items-center gap-2 px-2 sm:px-3 py-2 rounded-full bg-black/30 shrink-0" style={{ border: `1px solid ${BRIGHT_CYAN}` }}>
          <button
            onClick={toggleMusic}
            className="text-cyan-400 hover:text-white transition"
            title={isPlaying ? 'Pause Music' : 'Play Music'}
          >
            {isPlaying ? <Pause size={18} /> : <Play size={18} />}
          </button>
          <div className="hidden sm:flex items-center gap-2">
            <VolumeX size={14} className="text-cyan-600" />
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={volume}
              onChange={(e) => setVolume(parseFloat(e.target.value))}
              className="w-16 h-1.5 bg-cyan-900 rounded-lg appearance-none cursor-pointer"
              style={{ accentColor: BRIGHT_CYAN }}
            />
            <Volume2 size={14} className="text-cyan-400" />
          </div>
        </div>

        {/* Settings Button */}
        <button
          onClick={onSettingsClick}
          className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition shadow-md shrink-0"
          style={{ border: `1px solid ${BRIGHT_CYAN}`, color: BRIGHT_CYAN }}
          title="Settings"
        >
          <Settings size={18} style={{ color: BRIGHT_CYAN }} />
        </button>

        {/* Location Button */}
        <button
          onClick={onLocationClick}
          className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition shadow-md shrink-0"
          style={{ border: `1px solid ${BRIGHT_CYAN}`, color: BRIGHT_CYAN }}
        >
          <MapPin size={18} style={{ color: BRIGHT_CYAN }} />
        </button>

        {/* Clock */}
        <div className="text-right">
          <div className="text-lg sm:text-3xl font-bold text-white font-vt323 tracking-widest">
            {localTime.toLocaleTimeString([], timeOptions)}
          </div>
          <div className="text-sm text-white font-vt323 hidden sm:block">{localTime.toLocaleDateString([], dateOptions)}</div>
        </div>
      </div>
    </header>
  );
};

export default Header;
