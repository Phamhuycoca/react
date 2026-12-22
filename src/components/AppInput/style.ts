import { createStyles } from 'antd-style'

export const useStyles = createStyles(({ token, css }) => ({
  root: css`
    &:not(:disabled):hover {
      background: ${token.colorFillQuaternary};
    }
  `,
}))
