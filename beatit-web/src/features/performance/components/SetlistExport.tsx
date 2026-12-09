import beatItIcon from "@/assets/images/beat_it_app_icon.png";
import type { Ref } from "react";
import { Icon } from "@/shared/ui/Icon";
import type { SetlistTeam } from "../types";
import styles from "./SetlistExport.module.css";

interface SetlistExportProps {
  team: SetlistTeam;
  teamLabel: string;
  ref?: Ref<HTMLDivElement>;
}

/** 팀별 셋리스트 저장 이미지(SET LIST 디자인). 곡 10개 제한 없이 전부 그린다. */
export function SetlistExport({ team, teamLabel, ref }: SetlistExportProps) {
  return (
    <div ref={ref} className={styles.canvas}>
      <img className={styles.logo} src={beatItIcon} alt="" />
      <p className={styles.kicker}>SET LIST</p>
      <h2 className={styles.team}>{teamLabel}</h2>
      <ol className={styles.songs}>
        {team.musics.map((song, index) => (
          <li key={index} className={styles.song}>
            <span className={styles.number}>{index + 1}</span>
            <span className={styles.play}>
              <Icon name="performance/play" size={11} />
            </span>
            <div>
              <p className={styles.songTitle}>{song.musicTitle}</p>
              <p className={styles.artist}>{song.musicArtist}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
