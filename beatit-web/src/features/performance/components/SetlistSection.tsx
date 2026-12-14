import { useEffect, useRef, useState } from "react";
import { Chip } from "@/shared/ui/Chip";
import { Icon } from "@/shared/ui/Icon";
import { smoothScrollTo } from "@/shared/lib/smoothScroll";
import { getTeamLabel } from "../lib/teamLabel";
import type { SetlistMusic, SetlistTeam } from "../types";
import styles from "./SetlistSection.module.css";

const VISIBLE_SONG_LIMIT = 10;
const TEAM_SCROLL_DURATION = 400;

export function SetlistSection({ setlist }: { setlist: SetlistTeam[] }) {
  const [teamIndex, setTeamIndex] = useState(0);
  const [showAll, setShowAll] = useState(false);
  const [playingUrl, setPlayingUrl] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);
  const headerRef = useRef<HTMLElement | null>(null);

  useEffect(() => () => audioRef.current?.pause(), []);

  const songs = setlist[teamIndex]?.musics ?? [];
  const visibleSongs = showAll ? songs : songs.slice(0, VISIBLE_SONG_LIMIT);

  function stopPreview() {
    audioRef.current?.pause();
    setPlayingUrl(null);
  }

  function togglePreview(url: string) {
    const wasPlaying = playingUrl === url;
    stopPreview();
    if (wasPlaying) return;
    const audio = new Audio(url);
    audio.onended = () => setPlayingUrl(null);
    void audio.play();
    audioRef.current = audio;
    setPlayingUrl(url);
  }

  function selectTeam(index: number) {
    stopPreview();
    setTeamIndex(index);
    setShowAll(false);
    scrollToListTop();
  }

  // 목록을 내려 본 상태에서 팀을 바꾸면, 고정된 헤더 바로 아래에 새 셋리의 1번 곡이 오도록 올린다.
  function scrollToListTop() {
    const section = sectionRef.current;
    const header = headerRef.current;
    if (!section || !header) return;
    const stickyTop = parseFloat(getComputedStyle(header).top) || 0;
    const target = window.scrollY + section.getBoundingClientRect().top - stickyTop;
    if (window.scrollY > target) smoothScrollTo(target, TEAM_SCROLL_DURATION);
  }

  return (
    <section ref={sectionRef}>
      <header ref={headerRef} className={styles.header}>
        <h2>공연 셋리스트</h2>
        {setlist.length === 0 ? (
          <p className={styles.noSetlist}>등록된 셋리스트 없음</p>
        ) : (
          <div className={styles.chips}>
            {setlist.map((team, index) => (
              <Chip key={index} selected={index === teamIndex} onClick={() => selectTeam(index)}>
                {getTeamLabel(team, index)}
              </Chip>
            ))}
          </div>
        )}
      </header>

      <div className={styles.songs}>
        {songs.length === 0 ? (
          <p className={styles.empty}>아직 공개된 공연 곡 목록이 없습니다.</p>
        ) : (
          <ol className={styles.list}>
            {visibleSongs.map((song, index) => (
              <SongItem
                key={index}
                number={index + 1}
                song={song}
                playing={playingUrl !== null && playingUrl === song.musicPreviewUrl}
                onTogglePreview={togglePreview}
              />
            ))}
          </ol>
        )}
      </div>

      {songs.length > VISIBLE_SONG_LIMIT && (
        <button type="button" className={styles.more} onClick={() => setShowAll((value) => !value)}>
          {showAll ? "접기" : "더보기"}
          <Icon
            name="performance/down_arrow"
            size={13}
            className={`${styles.moreArrow} ${showAll ? styles.flipped : ""}`}
          />
        </button>
      )}
    </section>
  );
}

interface SongItemProps {
  number: number;
  song: SetlistMusic;
  playing: boolean;
  onTogglePreview: (url: string) => void;
}

function SongItem({ number, song, playing, onTogglePreview }: SongItemProps) {
  const previewUrl = song.musicPreviewUrl;
  return (
    <li className={styles.song}>
      <div className={styles.row}>
        <span className={styles.number}>{number}</span>
        <div className={styles.cover}>
          {song.musicImageUrl ? (
            <img src={song.musicImageUrl} alt="" />
          ) : (
            <Icon name="performance/performance" size={15} className={styles.coverFallback} />
          )}
          {previewUrl && (
            <button
              type="button"
              className={styles.play}
              aria-label={playing ? "미리듣기 멈추기" : "미리듣기"}
              onClick={() => onTogglePreview(previewUrl)}>
              <Icon name={playing ? "etc/pause" : "etc/play"} size={20} />
            </button>
          )}
        </div>
        <div className={styles.text}>
          <p className={styles.songTitle}>{song.musicTitle}</p>
          <p className={styles.artist}>{song.musicArtist}</p>
        </div>
      </div>
      {song.description?.trim() && <p className={styles.description}>{song.description}</p>}
    </li>
  );
}
