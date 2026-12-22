import { createStyles } from 'antd-style'

export const useStyles = createStyles(({ token, css }) => ({
  page: css`
    display: grid;
    place-items: center;
    min-height: 100vh;
    box-sizing: border-box;
    padding: ${token.padding}px;
  `,
  card: css`
    width: 100%;
    max-width: 400px;
  `,
  alert: css`
    margin-bottom: ${token.margin}px;
  `,
}))
