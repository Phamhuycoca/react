import { createStyles } from 'antd-style'

export const useStyles = createStyles(({ token, css, prefixCls }) => ({
  root: css`
    border-radius: ${token.borderRadiusLG}px;
    box-shadow: ${token.boxShadowTertiary};

    .${prefixCls}-card-head-title {
      font-size: ${token.fontSizeLG}px;
      font-weight: 600;
    }
  `,
}))
