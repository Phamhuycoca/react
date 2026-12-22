import { createStyles } from 'antd-style'

export const useStyles = createStyles(({ token, css, prefixCls }) => ({
  root: css`
    .${prefixCls}-modal-title {
      font-size: ${token.fontSizeHeading4}px;
    }

    .${prefixCls}-modal-footer {
      margin-top: ${token.marginLG}px;
    }
  `,
}))
