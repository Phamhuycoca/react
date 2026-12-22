import { createStyles } from 'antd-style'

export const useStyles = createStyles(({ token, css }) => ({
  root: css`
    font-weight: 600;

    &:not(:disabled):active {
      transform: translateY(1px);
    }

    &:focus-visible {
      outline: 2px solid ${token.colorPrimaryBorder};
      outline-offset: 2px;
    }
  `,
}))
