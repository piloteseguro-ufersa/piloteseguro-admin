function IconBxImage(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      height="1em"
      width="1em"
      {...props}
    >
      <path d="M8.998999999999999 9.5 A1.5 1.5 0 0 1 7.499 11 A1.5 1.5 0 0 1 5.999 9.5 A1.5 1.5 0 0 1 8.998999999999999 9.5 z" />
      <path d="M10.499 14l-1.5-2-3 4h12l-4.5-6z" />
      <path d="M19.999 4h-16c-1.103 0-2 .897-2 2v12c0 1.103.897 2 2 2h16c1.103 0 2-.897 2-2V6c0-1.103-.897-2-2-2zm-16 14V6h16l.002 12H3.999z" />
    </svg>
  )
}

export default IconBxImage
