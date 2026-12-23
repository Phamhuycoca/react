import { createStyles } from 'antd-style'
import type { BlockProps } from './fields'
import { LinkBlock } from './LinkBlock'
import { isSafeUrl } from './url'

const useStyles = createStyles(({ token, css }) => ({
  root: css`
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: center;
    gap: ${token.margin}px;
    min-height: 260px;
    padding: ${token.paddingXL}px;
    overflow: hidden;
    border-radius: ${token.borderRadiusLG}px;
    background: #12305c;
    color: #fff;
    isolation: isolate;
    overflow-wrap: anywhere;
  `,
  image: css`
    position: absolute;
    inset: 0;
    z-index: -2;
    width: 100%;
    height: 100%;
    object-fit: cover;
  `,
  /* Lớp phủ tối để chữ trắng đọc được trên mọi ảnh. */
  shade: css`
    position: absolute;
    inset: 0;
    z-index: -1;
    background: rgb(0 0 0 / 50%);
  `,
  title: css`
    margin: 0;
    font-size: ${token.fontSizeHeading1}px;
    line-height: ${token.lineHeightHeading1};
  `,
  text: css`
    max-width: 60ch;
    margin: 0;
    font-size: ${token.fontSizeLG}px;
    white-space: pre-wrap;
  `,
}))

export function BannerBlock({ props }: { props: BlockProps }) {
  const { styles } = useStyles()
  return (
    <section className={styles.root}>
      {isSafeUrl(props.image) && (
        <>
          <img className={styles.image} src={props.image} alt="" />
          <div className={styles.shade} />
        </>
      )}
      <h2 className={styles.title}>{props.title}</h2>
      {props.text && <p className={styles.text}>{props.text}</p>}
      {props.label && <LinkBlock props={props} />}
    </section>
  )
}
