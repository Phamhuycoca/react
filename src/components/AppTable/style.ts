import { createStyles } from 'antd-style'

export const useStyles = createStyles(({ token, css, prefixCls }) => ({
  root: css`
    .${prefixCls}-table-thead > tr > th {
      color: ${token.colorTextSecondary};
      font-weight: 600;
      white-space: nowrap;
    }

    .${prefixCls}-table-tbody > tr:last-child > td {
      border-bottom: none;
    }
  `,
}))
