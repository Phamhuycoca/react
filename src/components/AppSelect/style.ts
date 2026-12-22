import { createStyles } from 'antd-style'

export const useStyles = createStyles(({ token, css, prefixCls }) => ({
  root: css`
    min-width: 160px;

    &:not(.${prefixCls}-select-disabled):hover {
      background: ${token.colorFillQuaternary};
    }
  `,
}))
