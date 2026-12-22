import { createStyles } from 'antd-style'

export const useStyles = createStyles(({ token, css }) => ({
  toolbar: css`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: flex-end;
    gap: ${token.marginXS}px;
    margin-bottom: ${token.margin}px;
  `,
  editor: css`
    display: grid;
    grid-template-columns: 184px minmax(0, 1fr) 280px;
    align-items: start;
    gap: ${token.margin}px;

    @media (max-width: ${token.screenXL}px) {
      grid-template-columns: minmax(0, 1fr);
    }
  `,
  palette: css`
    display: grid;
    gap: ${token.marginXS}px;

    @media (max-width: ${token.screenXL}px) {
      grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
    }
  `,
  paletteItem: css`
    && {
      justify-content: flex-start;
      cursor: grab;
      touch-action: none;
    }
  `,
  canvas: css`
    min-height: 360px;
    padding: ${token.padding}px ${token.padding}px 96px;
    border: 1px dashed ${token.colorBorder};
    border-radius: ${token.borderRadiusLG}px;
  `,
  canvasOver: css`
    border-color: ${token.colorPrimary};
    background: ${token.colorPrimaryBg};
  `,
  block: css`
    position: relative;
    box-sizing: border-box;
    padding: ${token.paddingXS}px;
    border: 1px solid ${token.colorBorderSecondary};
    border-radius: ${token.borderRadiusLG}px;
    background: ${token.colorBgContainer};
    cursor: pointer;
  `,
  selected: css`
    border-color: ${token.colorPrimary};
    box-shadow: 0 0 0 1px ${token.colorPrimary};
  `,
  invalid: css`
    border-color: ${token.colorError};
  `,
  dragging: css`
    opacity: 0.4;
  `,
  dropBefore: css`
    &::before {
      content: '';
      position: absolute;
      inset-block: 0;
      inset-inline-start: -9px;
      width: 3px;
      border-radius: 2px;
      background: ${token.colorPrimary};
    }
  `,
  dropAfter: css`
    &::after {
      content: '';
      position: absolute;
      inset-block: 0;
      inset-inline-end: -9px;
      width: 3px;
      border-radius: 2px;
      background: ${token.colorPrimary};
    }
  `,
  blockBar: css`
    display: flex;
    align-items: center;
    gap: ${token.marginXXS}px;
    margin-bottom: ${token.marginXS}px;
  `,
  blockName: css`
    && {
      flex: 1;
      min-width: 0;
      justify-content: flex-start;
      overflow: hidden;
      color: ${token.colorTextSecondary};
    }
  `,
  handle: css`
    && {
      cursor: grab;
      touch-action: none;
    }
  `,
  overlay: css`
    display: inline-flex;
    align-items: center;
    gap: ${token.marginXS}px;
    padding: ${token.paddingXS}px ${token.padding}px;
    border-radius: ${token.borderRadius}px;
    background: ${token.colorPrimary};
    box-shadow: ${token.boxShadowSecondary};
    color: ${token.colorTextLightSolid};
    cursor: grabbing;
  `,
}))
