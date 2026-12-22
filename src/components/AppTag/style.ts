import { createStyles } from 'antd-style'

export const useStyles = createStyles(({ token, css }) => ({
  root: css`
    padding-inline: ${token.paddingSM}px;
    border-radius: 999px;
    font-weight: 500;
  `,
}))
