import { createStyles } from 'antd-style'

/** Lưới 12 cột, dùng chung cho trang xem và trình sửa. */
export const useGridStyles = createStyles(({ token, css }) => {
  const span = (columns: number) => css`
    grid-column: span ${columns};
    min-width: 0;

    @media (max-width: ${token.screenMD}px) {
      grid-column: 1 / -1;
    }
  `
  return {
    grid: css`
      display: grid;
      grid-template-columns: repeat(12, minmax(0, 1fr));
      align-items: start;
      gap: ${token.margin}px;
    `,
    third: span(4),
    half: span(6),
    twoThirds: span(8),
    full: span(12),
  }
})
