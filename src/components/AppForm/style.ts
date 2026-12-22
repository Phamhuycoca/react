import { createStyles } from 'antd-style'

export const useStyles = createStyles(({ token, css, prefixCls }) => ({
  root: css`
    .${prefixCls}-form-item-label > label {
      color: ${token.colorTextSecondary};
      font-weight: 500;
    }
  `,
}))
