import { createStyles } from 'antd-style'

export const useProductStyles = createStyles(({ token, css }) => ({
  grid: css`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(240px, 45%), 1fr));
    gap: ${token.margin}px;
    margin: 0;
    padding: 0;
    list-style: none;
  `,
  card: css`
    display: block;
    height: 100%;
    overflow: hidden;
    border: 1px solid ${token.colorBorderSecondary};
    border-radius: ${token.borderRadiusLG}px;
    background: ${token.colorBgContainer};
    color: ${token.colorText};
  `,
  cardLink: css`
    transition: border-color ${token.motionDurationMid};

    &:hover,
    &:focus-visible {
      border-color: ${token.colorPrimary};
      color: ${token.colorText};
    }
  `,
  cardBody: css`
    display: grid;
    gap: ${token.marginXXS}px;
    padding: ${token.paddingSM}px;
    overflow-wrap: anywhere;
  `,
  price: css`
    color: ${token.colorPrimary};
    font-size: ${token.fontSizeLG}px;
    font-weight: 600;
  `,
  image: css`
    display: flex;
    align-items: center;
    justify-content: center;
    aspect-ratio: 1;
    overflow: hidden;
    background: ${token.colorFillTertiary};
    color: ${token.colorTextQuaternary};
    font-size: 48px;

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  `,
  detail: css`
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(280px, 100%), 1fr));
    align-items: start;
    gap: ${token.marginLG}px;
    overflow-wrap: anywhere;
  `,
  detailImage: css`
    overflow: hidden;
    border-radius: ${token.borderRadiusLG}px;
  `,
}))
