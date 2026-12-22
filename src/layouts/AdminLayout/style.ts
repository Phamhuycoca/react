import { createStyles } from 'antd-style'

export const useStyles = createStyles(({ token, css, prefixCls }) => ({
  root: css`
    min-height: 100vh;
  `,
  sider: css`
    && {
      position: sticky;
      top: 0;
      height: 100vh;
      overflow: auto;
      background: ${token.colorBgContainer};
      border-inline-end: 1px solid ${token.colorBorderSecondary};
    }
  `,
  brand: css`
    display: flex;
    align-items: center;
    justify-content: center;
    height: 64px;
    color: ${token.colorPrimary};
    font-size: ${token.fontSizeLG}px;
    font-weight: 700;
    white-space: nowrap;
  `,
  menu: css`
    &&.${prefixCls}-menu-root {
      border-inline-end: none;
    }
  `,
  drawer: css`
    .${prefixCls}-drawer-body {
      padding: 0;
    }
  `,
  header: css`
    && {
      position: sticky;
      top: 0;
      z-index: 10;
      display: flex;
      align-items: center;
      gap: ${token.marginXS}px;
      padding-inline: ${token.padding}px;
      background: ${token.colorBgContainer};
      border-bottom: 1px solid ${token.colorBorderSecondary};
    }
  `,
  title: css`
    flex: 1;
    min-width: 0;
    margin: 0;
    overflow: hidden;
    font-size: ${token.fontSizeLG}px;
    line-height: ${token.lineHeightLG};
    text-overflow: ellipsis;
    white-space: nowrap;
  `,
  content: css`
    min-width: 0;
    padding: ${token.paddingLG}px;

    @media (max-width: ${token.screenMD}px) {
      padding: ${token.padding}px;
    }
  `,
}))
