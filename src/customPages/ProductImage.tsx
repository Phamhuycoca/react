import { useState } from 'react'
import { PictureOutlined } from '@ant-design/icons'
import { useProductStyles } from './productStyle'
import { isSafeUrl } from './url'

export function ProductImage({ src, alt }: { src: string; alt: string }) {
  const { styles } = useProductStyles()
  const [failed, setFailed] = useState<string | null>(null)
  return (
    <div className={styles.image}>
      {isSafeUrl(src) && failed !== src ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onError={() => setFailed(src)}
        />
      ) : (
        <PictureOutlined aria-hidden />
      )}
    </div>
  )
}
