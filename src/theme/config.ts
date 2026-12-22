import { theme, type ThemeConfig } from 'antd'
import type { ThemeAppearance } from 'antd-style'
import { brandTokens } from './tokens'

export function getThemeConfig(appearance: ThemeAppearance): ThemeConfig {
  return {
    token: brandTokens,
    algorithm:
      appearance === 'dark' ? theme.darkAlgorithm : theme.defaultAlgorithm,
  }
}
