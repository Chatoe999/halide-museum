import ZAI from 'z-ai-web-dev-sdk'
import fs from 'fs'
import path from 'path'

const OUT_DIR = path.resolve(process.cwd(), 'public/images')

const BW = 'fine art black and white photograph, analog medium format film, subtle film grain, deep tonal range, minimalist composition, museum exhibition print quality, high quality, detailed'
const MUTED = 'fine art photograph, muted desaturated color, analog medium format film, subtle grain, quiet intimate mood, gallery exhibition print quality, high quality, detailed'

const JOBS: Array<{ file: string; size: string; prompt: string }> = [
  // ---- Silent Meridian (landscape / documentary, B&W) ----
  {
    file: 'works/sil-01.png', size: '1344x768',
    prompt: `vast mountain ridge emerging from rolling fog layers, lone distant valley, ${BW}`,
  },
  {
    file: 'works/sil-02.png', size: '864x1152',
    prompt: `lone silhouetted figure walking across an enormous pale sand dune, high key minimal composition, ${BW}`,
  },
  {
    file: 'works/sil-03.png', size: '1152x864',
    prompt: `long exposure seascape with smooth silk-like water and a single dark rock on the horizon line, ${BW}`,
  },
  {
    file: 'works/sil-04.png', size: '864x1152',
    prompt: `misty pine forest in dense fog, layered tree silhouettes fading into white, atmospheric, ${BW}`,
  },
  {
    file: 'works/sil-05.png', size: '1344x768',
    prompt: `aerial view of braided glacial river delta patterns seen from directly above, abstract natural texture, high contrast, ${BW}`,
  },
  // ---- The Quiet Hours (portraiture) ----
  {
    file: 'works/qui-01.png', size: '864x1152',
    prompt: `elderly woman seated beside a tall window, soft north light across her face, gentle expression, shallow depth of field, ${MUTED}`,
  },
  {
    file: 'works/qui-02.png', size: '864x1152',
    prompt: `young man standing in a dim kitchen, morning light through venetian blinds casting striped shadows, contemplative, ${MUTED}`,
  },
  {
    file: 'works/qui-03.png', size: '864x1152',
    prompt: `two sisters standing together in a sunlit doorway, calm stillness, natural light, ${MUTED}`,
  },
  {
    file: 'works/qui-04.png', size: '864x1152',
    prompt: `close view of a violin maker's hands at a wooden workbench, wood shavings, warm side light, shallow depth of field, ${MUTED}`,
  },
  // ---- Concrete Poems (architecture documentary, B&W) ----
  {
    file: 'works/con-01.png', size: '1152x864',
    prompt: `spiralling brutalist concrete stairwell seen from above, graphic geometry, strong contrast, ${BW}`,
  },
  {
    file: 'works/con-02.png', size: '864x1152',
    prompt: `raw concrete facade cut by a strong diagonal sunlight shadow, abstract modernist architecture, minimal, ${BW}`,
  },
  {
    file: 'works/con-03.png', size: '1152x864',
    prompt: `empty modernist pavilion with repeated concrete columns and long shadows, minimalist architecture, ${BW}`,
  },
  {
    file: 'works/con-04.png', size: '864x1152',
    prompt: `abstract grid of high-rise tower windows at dusk, geometric repetition, faint reflections, ${BW}`,
  },
  // ---- Ghost Botany (conceptual still life) ----
  {
    file: 'works/gho-01.png', size: '864x1152',
    prompt: `dried wildflowers and grasses arranged against a deep black backdrop, chiaroscuro baroque lighting, conceptual still life, museum print quality, high quality, detailed`,
  },
  {
    file: 'works/gho-02.png', size: '1152x864',
    prompt: `pressed fern specimen on a glowing lightbox, translucent leaves, minimalist scientific study, conceptual, gallery print quality, high quality, detailed`,
  },
  {
    file: 'works/gho-03.png', size: '864x1152',
    prompt: `single wilting tulip in a tall glass vase against a dark studio backdrop, sculptural side light, deep shadows, conceptual still life, museum print quality`,
  },
  {
    file: 'works/gho-04.png', size: '1152x864',
    prompt: `dried botanical specimens suspended on fine threads against a pale grey backdrop, floating, surreal minimal composition, conceptual, gallery print quality`,
  },
  // ---- Artist portraits ----
  {
    file: 'artists/voss.png', size: '864x1152',
    prompt: `black and white portrait of a middle-aged European male photographer with glasses and a grey beard, standing in his studio beside large framed landscape prints, thoughtful, natural window light, fine art portrait, gallery quality, high quality, detailed`,
  },
  {
    file: 'artists/ellison.png', size: '864x1152',
    prompt: `fine art portrait, muted desaturated color: woman in her forties with short dark hair and a gentle gaze, medium format camera hanging at her side, soft window light, gallery quality, high quality, detailed`,
  },
  {
    file: 'artists/reiter.png', size: '864x1152',
    prompt: `black and white environmental portrait of a young male photographer in an urban concrete passage, camera around his neck, calm confident look, fine art portrait, gallery quality, high quality, detailed`,
  },
  {
    file: 'artists/malraux.png', size: '864x1152',
    prompt: `fine art portrait, dark moody studio: French female artist in her fifties arranging dried flowers on a table, dramatic side light, sculptural shadows, gallery quality, high quality, detailed`,
  },
]

async function worker(id: number, zai: Awaited<ReturnType<typeof ZAI.create>>, queue: typeof JOBS, failures: string[]) {
  while (queue.length > 0) {
    const job = queue.shift()
    if (!job) break
    const out = path.join(OUT_DIR, job.file)
    if (fs.existsSync(out) && fs.statSync(out).size > 10000) {
      console.log(`[skip] ${job.file}`)
      continue
    }
    let ok = false
    for (let attempt = 1; attempt <= 5 && !ok; attempt++) {
      try {
        const res = await zai.images.generations.create({ prompt: job.prompt, size: job.size })
        const b64 = res?.data?.[0]?.base64
        if (!b64) throw new Error('empty base64 in response')
        fs.mkdirSync(path.dirname(out), { recursive: true })
        fs.writeFileSync(out, Buffer.from(b64, 'base64'))
        console.log(`[ok] ${job.file} (${job.size})`)
        ok = true
      } catch (e) {
        const msg = e instanceof Error ? e.message : String(e)
        console.log(`[err] ${job.file} attempt ${attempt}: ${msg}`)
        const is429 = msg.includes('429')
        await new Promise((r) => setTimeout(r, (is429 ? 6000 : 2000) * attempt))
      }
    }
    if (!ok) failures.push(job.file)
  }
}

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true })
  const zai = await ZAI.create()
  const queue = [...JOBS]
  const failures: string[] = []
  await Promise.all([
    worker(1, zai, queue, failures),
    worker(2, zai, queue, failures),
  ])
  const summary = failures.length ? failures.join(',') : 'none'
  console.log(`DONE failures=${summary}`)
  fs.writeFileSync('/tmp/imggen.done', `${new Date().toISOString()} failures=${summary}\n`)
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
