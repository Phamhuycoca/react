import { createStyles } from 'antd-style'

export const useStyles = createStyles(({ token, css, responsive }) => ({
  grid: css`
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: ${token.marginLG}px;

    ${responsive.mobile} {
      grid-template-columns: minmax(0, 1fr);
    }
  `,
}))
