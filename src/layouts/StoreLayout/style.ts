import { createStyles } from 'antd-style'

export const useStyles = createStyles(({ token, css, prefixCls }) => ({
  root: css`
    display: flex;
    flex-direction: column;
    min-height: 100vh;
    background: ${token.colorBgLayout};
    color: ${token.colorText};
  `,
  header: css`
    position: sticky;
    top: 0;
    z-index: 10;
    background: ${token.colorBgContainer};
    border-bottom: 1px solid ${token.colorBorderSecondary};
  `,
  bar: css`
    display: flex;
    align-items: center;
    gap: ${token.margin}px;
    box-sizing: border-box;
    width: 100%;
    max-width: 1200px;
    height: 64px;
    margin-inline: auto;
    padding-inline: ${token.padding}px;
  `,
  brand: css`
    min-width: 0;
    overflow: hidden;
    font-size: ${token.fontSizeLG}px;
    font-weight: 700;
    text-overflow: ellipsis;
    white-space: nowrap;
  `,
  nav: css`
    flex: 1;
    min-width: 0;

    .${prefixCls}-menu-horizontal {
      border-bottom: none;
      background: transparent;
    }
  `,
  content: css`
    flex: 1;
    box-sizing: border-box;
    width: 100%;
    max-width: 1200px;
    margin-inline: auto;
    padding: ${token.paddingLG}px ${token.padding}px;
  `,
  footer: css`
    padding: ${token.paddingLG}px ${token.padding}px;
    border-top: 1px solid ${token.colorBorderSecondary};
    color: ${token.colorTextSecondary};
    text-align: center;
  `,
}))
