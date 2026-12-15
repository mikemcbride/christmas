type CfImageTypes = {
  image: string
  /**
   * Text alternative. Required so a missing one shows up as a type error
   * instead of an unlabeled image. Pass "" only when the image is decorative
   * or an enclosing control already names it.
   */
  alt: string
  classes?: string
  is_bw?: boolean
  width?: number
  height?: number
  /**
   * Set on the one image that is the page's main above-the-fold content.
   * It is fetched immediately and ahead of other images; everything else is
   * lazy-loaded.
   */
  priority?: boolean
  /**
   * Smaller widths to offer alongside `width`, for an image that is shown at
   * very different sizes on different screens. The browser downloads the
   * smallest one that is still sharp, using `sizes` to know how wide the
   * image will be displayed. Each extra width is one more image
   * transformation on Cloudflare.
   */
  widths?: number[]
  /** Displayed width of the image, in HTML `sizes` syntax. Needed with `widths`. */
  sizes?: string
}
export default function CfImage({ image, alt, classes, is_bw, width, height, priority, widths, sizes }: CfImageTypes) {

  const url = (w?: number, h?: number) => {
    // f=auto lets Cloudflare pick the smallest format the browser accepts (AVIF, else WebP)
    let options = ['fit=cover', 'g=face', 'f=auto', 'q=80']
    if (is_bw) {
      options.push('saturation=0')
    }
    if (w) {
      options.push(`w=${w}`)
    }
    if (h) {
      options.push(`h=${h}`)
    }
    return `https://christmas.mcbrides.us/cdn-cgi/image/${options.join(',')}/https://christmas.r2.mcbrides.us/${image}`
  }

  let imageSrc = url(width, height)

  // one candidate per width, each with the same proportions as width x height
  let srcset = width && widths && widths.length
    ? [...widths, width]
      .map((w) => `${url(w, height ? Math.round(height * w / width) : undefined)} ${w}w`)
      .join(', ')
    : undefined

  return (
    <img
      loading={priority ? 'eager' : 'lazy'}
      fetchpriority={priority ? 'high' : undefined}
      srcset={srcset}
      sizes={srcset ? sizes : undefined}
      src={imageSrc}
      alt={alt}
      className={`${classes}`} />
  )
}

