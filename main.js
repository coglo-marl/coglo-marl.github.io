const partition = document.getElementById('part')
const videos = document.querySelectorAll('.route video')
const descriptions = {
  '4x2': 'Four agents each control one leg.',
  '2x4': 'One agent controls the front legs and the other controls the rear legs.',
  '2x4d': 'Each agent controls the two legs on one side of the body.'
}

const motion = matchMedia('(prefers-reduced-motion: reduce)')
const observer = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (motion.matches) continue
    if (entry.intersectionRatio >= 0.45) {
      // The native play button remains available if autoplay is blocked.
      entry.target.play().catch(() => {})
    } else {
      entry.target.pause()
    }
  }
}, {threshold: 0.45})
for (const video of videos) observer.observe(video)

partition.addEventListener('click', event => {
  const button = event.target.closest('button')
  if (!button || button.getAttribute('aria-pressed') === 'true') return
  const part = button.dataset.value
  partition.querySelector('[aria-pressed="true"]').setAttribute('aria-pressed', 'false')
  button.setAttribute('aria-pressed', 'true')
  document.getElementById('detail').textContent = descriptions[part]
  for (const video of document.querySelectorAll('#rollouts video')) {
    const size = video.dataset.size
    const clip = [part, size, 1].join('-')
    video.setAttribute('aria-label', 'AntMaze ' + size + ' ' + descriptions[part] + ' Task 1')
    observer.unobserve(video)
    video.poster = clip + '.jpg'
    video.src = clip + '.mp4'
    observer.observe(video)
  }
})
