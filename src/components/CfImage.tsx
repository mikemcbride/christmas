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
}
export default function CfImage({ image, alt, classes, is_bw, width, height, priority }: CfImageTypes) {

  // f=auto lets Cloudflare pick the smallest format the browser accepts (AVIF, else WebP)
  let options = ['fit=cover', 'g=face', 'f=auto', 'q=80']
  if (is_bw) {
    options.push('saturation=0')
  }
  if (width) {
    options.push(`w=${width}`)
  }
  if (height) {
    options.push(`h=${height}`)
  }
  let imageSrc = `https://christmas.mcbrides.us/cdn-cgi/image/${options.join(',')}/https://christmas.r2.mcbrides.us/${image}`

  return (
    <img
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      src={imageSrc}
      alt={alt}
      className={`${classes}`} />
  )
}

