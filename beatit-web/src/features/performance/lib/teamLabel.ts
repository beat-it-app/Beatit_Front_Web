import type { SetlistTeam } from '../types'

export const getTeamLabel = (team: SetlistTeam, index: number) => team.teamName?.trim() || `${index + 1}팀`
