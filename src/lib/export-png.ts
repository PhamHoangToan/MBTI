/** Xuất một phần tử thành ảnh PNG đúng kích thước gốc rồi tải về. */
export async function exportPng(node: HTMLElement, width: number, height: number, filename: string) {
  const { toBlob } = await import('html-to-image')
  await document.fonts.ready
  const opts = { width, height, pixelRatio: 1, canvasWidth: width, canvasHeight: height }
  // Safari chưa kịp giải mã ảnh ở lần đầu, nên dựng một lượt nháp trước.
  await toBlob(node, opts)
  const blob = await toBlob(node, opts)
  if (!blob) throw new Error('Không tạo được ảnh')
  const url = URL.createObjectURL(blob)
  const a = Object.assign(document.createElement('a'), { href: url, download: filename })
  document.body.append(a); a.click(); a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 10_000)
}
