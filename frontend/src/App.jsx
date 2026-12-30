import { useEffect, useRef, useState } from 'react'
import './styles.scss'

const demoPosts = [
  { id: 'demo-01', title: 'Manhã dourada', variant: 'sunrise' },
  { id: 'demo-02', title: 'Flores de verão', variant: 'flowers' },
  { id: 'demo-03', title: 'Entre montanhas', variant: 'mountains' },
  { id: 'demo-04', title: 'Folhas ao sol', variant: 'leaves' },
  { id: 'demo-05', title: 'Maré calma', variant: 'ocean' },
  { id: 'demo-06', title: 'Pausa para café', variant: 'coffee' },
  { id: 'demo-07', title: 'Jardim vivo', variant: 'garden' },
  { id: 'demo-08', title: 'Casa terracota', variant: 'arches' },
  { id: 'demo-09', title: 'Frutos da estação', variant: 'citrus' },
]

const acceptedTypes = new Set(['image/jpeg', 'image/png', 'image/webp'])
const maxFileSize = 10 * 1024 * 1024

function Icon({ name }) {
  if (name === 'plus') {
    return (
      <svg viewBox="0 0 20 20" aria-hidden="true">
        <path d="M10 4v12M4 10h12" />
      </svg>
    )
  }

  if (name === 'left') {
    return (
      <svg viewBox="0 0 20 20" aria-hidden="true">
        <path d="m12 4-6 6 6 6" />
      </svg>
    )
  }

  if (name === 'right') {
    return (
      <svg viewBox="0 0 20 20" aria-hidden="true">
        <path d="m8 4 6 6-6 6" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="m5 5 10 10M15 5 5 15" />
    </svg>
  )
}

function DemoArtwork({ variant }) {
  const shapes = {
    sunrise: (
      <>
        <circle cx="200" cy="145" r="72" />
        <path d="M0 274c56-38 93-53 142-31 46 21 79 13 117-14 50-35 91-34 141-4v175H0z" />
        <path d="M0 330c66-33 106-25 158 0 50 24 101 17 148-7 35-18 65-18 94-9v90H0z" />
      </>
    ),
    flowers: (
      <>
        <path d="M95 370c32-105 88-134 154-201M191 370c-9-81 11-139 67-206M284 370c-1-83 25-127 66-162" />
        <circle cx="241" cy="150" r="37" />
        <circle cx="210" cy="123" r="26" />
        <circle cx="274" cy="122" r="26" />
        <circle cx="211" cy="181" r="26" />
        <circle cx="274" cy="180" r="26" />
        <circle cx="328" cy="208" r="23" />
        <circle cx="305" cy="187" r="17" />
        <circle cx="350" cy="187" r="17" />
        <circle cx="305" cy="230" r="17" />
        <circle cx="350" cy="230" r="17" />
      </>
    ),
    mountains: (
      <>
        <circle cx="300" cy="105" r="48" />
        <path d="m-20 318 126-160 87 113 78-126 159 173v82H-20z" />
        <path d="m195 270 76-125 54 68-36-9-18 25-25-13z" />
        <path d="m-20 330 125-90 90 63 86-45 139 86v69H-20z" />
      </>
    ),
    leaves: (
      <>
        <path d="M203 385c0-109 20-205 72-293M194 322c-66-10-106-54-111-119 70 4 112 44 111 119ZM220 258c61-18 97-62 96-126-65 12-101 55-96 126ZM187 190c-46-15-72-48-72-96 49 8 77 41 72 96Z" />
        <path d="M79 380h246v26H79z" />
      </>
    ),
    ocean: (
      <>
        <circle cx="294" cy="119" r="56" />
        <path d="M0 252c52-34 97-34 149 0s97 34 149 0 97-34 149 0v180H0z" />
        <path d="M0 311c52-34 97-34 149 0s97 34 149 0 97-34 149 0v121H0z" />
        <path d="M0 369c52-34 97-34 149 0s97 34 149 0 97-34 149 0v63H0z" />
      </>
    ),
    coffee: (
      <>
        <path d="M91 166h208v141c0 46-37 83-83 83h-42c-46 0-83-37-83-83z" />
        <path d="M299 194h28c35 0 55 25 55 55s-20 55-55 55h-28" />
        <path d="M122 122c-16-26 19-32 3-59M190 122c-16-26 19-32 3-59M258 122c-16-26 19-32 3-59" />
        <path d="M52 402h300" />
      </>
    ),
    garden: (
      <>
        <path d="M201 352c-66-70-51-164 39-221 47 93 33 164-39 221ZM190 278C125 270 92 222 97 154c74 30 105 73 93 124ZM221 305c51-61 105-68 160-27-48 57-99 67-160 27Z" />
        <path d="M171 333h111l-15 76h-81z" />
        <path d="M154 333h145" />
      </>
    ),
    arches: (
      <>
        <path d="M62 378V181c0-75 60-135 135-135s135 60 135 135v197h-63V181c0-40-32-72-72-72s-72 32-72 72v197z" />
        <path d="M242 378V245c0-35 28-63 63-63s63 28 63 63v133h-48V245c0-8-7-15-15-15s-15 7-15 15v133z" />
        <path d="M31 378h346v38H31z" />
      </>
    ),
    citrus: (
      <>
        <circle cx="160" cy="227" r="97" />
        <circle cx="274" cy="271" r="78" />
        <path d="M152 129c-6-43 29-70 75-65-10 37-36 58-75 65ZM271 194c-4-38 27-62 68-57-9 33-32 52-68 57Z" />
        <path d="M160 152v150M85 227h150M107 174l106 106M213 174 107 280" />
      </>
    ),
  }

  return (
    <div className={`artwork artwork--${variant}`} aria-hidden="true">
      <svg viewBox="0 0 400 440" preserveAspectRatio="xMidYMid slice">
        {shapes[variant]}
      </svg>
      <span className="artwork-grain" />
    </div>
  )
}

function moveItem(items, sourceId, targetId) {
  const sourceIndex = items.findIndex((item) => item.id === sourceId)
  const targetIndex = items.findIndex((item) => item.id === targetId)

  if (sourceIndex < 0 || targetIndex < 0 || sourceIndex === targetIndex) {
    return items
  }

  const nextItems = [...items]
  const [item] = nextItems.splice(sourceIndex, 1)
  nextItems.splice(targetIndex, 0, item)
  return nextItems
}

function FeedTile({ item, index, total, onMove, onRemove, onDragStart, onDrop }) {
  return (
    <article
      className={`feed-tile${item.isLocal ? ' feed-tile--local' : ''}`}
      draggable
      onDragStart={(event) => onDragStart(event, item.id)}
      onDragOver={(event) => event.preventDefault()}
      onDrop={(event) => onDrop(event, item.id)}
      onDragEnd={() => onDragStart(null, null)}
    >
      {item.isLocal ? (
        <img className="tile-image" src={item.url} alt={item.fileName} />
      ) : (
        <DemoArtwork variant={item.variant} />
      )}

      <div className="tile-topline">
        <span className="tile-label">{item.isLocal ? 'Sua imagem' : 'Exemplo'}</span>
        {item.isLocal && (
          <button
            type="button"
            className="tile-action tile-remove"
            aria-label={`Remover ${item.fileName}`}
            onClick={() => onRemove(item.id)}
          >
            <Icon name="close" />
          </button>
        )}
      </div>

      <div className="tile-controls">
        <button
          type="button"
          className="tile-action"
          aria-label={`Mover ${item.title || item.fileName} para a posição anterior`}
          disabled={index === 0}
          onClick={() => onMove(item.id, -1)}
        >
          <Icon name="left" />
        </button>
        <span className="tile-position">{String(index + 1).padStart(2, '0')}</span>
        <button
          type="button"
          className="tile-action"
          aria-label={`Mover ${item.title || item.fileName} para a próxima posição`}
          disabled={index === total - 1}
          onClick={() => onMove(item.id, 1)}
        >
          <Icon name="right" />
        </button>
      </div>
    </article>
  )
}

function App() {
  const [posts, setPosts] = useState(demoPosts)
  const [feedback, setFeedback] = useState('')
  const [draggedId, setDraggedId] = useState(null)
  const fileInputRef = useRef(null)
  const objectUrls = useRef(new Set())

  useEffect(() => {
    const activeUrls = new Set(
      posts.filter((post) => post.isLocal).map((post) => post.url),
    )

    for (const url of objectUrls.current) {
      if (!activeUrls.has(url)) {
        URL.revokeObjectURL(url)
        objectUrls.current.delete(url)
      }
    }
  }, [posts])

  useEffect(
    () => () => {
      for (const url of objectUrls.current) {
        URL.revokeObjectURL(url)
      }
      objectUrls.current.clear()
    },
    [],
  )

  function openFilePicker() {
    fileInputRef.current?.click()
  }

  function handleFilesSelected(event) {
    const selectedFiles = Array.from(event.target.files || [])
    const newPosts = []
    const rejectedFiles = []

    for (const file of selectedFiles) {
      if (!acceptedTypes.has(file.type)) {
        rejectedFiles.push(`${file.name}: use JPG, PNG ou WebP`)
        continue
      }

      if (file.size > maxFileSize) {
        rejectedFiles.push(`${file.name}: o limite é 10 MB por imagem`)
        continue
      }

      const url = URL.createObjectURL(file)
      objectUrls.current.add(url)
      newPosts.push({
        id: crypto.randomUUID(),
        title: file.name,
        fileName: file.name,
        isLocal: true,
        url,
      })
    }

    if (newPosts.length > 0) {
      setPosts((currentPosts) => [...newPosts, ...currentPosts])
    }

    if (rejectedFiles.length > 0) {
      setFeedback(
        `Alguns arquivos não foram adicionados. ${rejectedFiles.join('; ')}.`,
      )
    } else if (newPosts.length > 0) {
      setFeedback(
        `${newPosts.length} imagem(ns) adicionada(s). Arraste para reorganizar ou use as setas.`,
      )
    }

    event.target.value = ''
  }

  function handleMove(id, direction) {
    setPosts((currentPosts) => {
      const index = currentPosts.findIndex((post) => post.id === id)
      const targetIndex = index + direction
      if (index < 0 || targetIndex < 0 || targetIndex >= currentPosts.length) {
        return currentPosts
      }
      return moveItem(currentPosts, id, currentPosts[targetIndex].id)
    })
  }

  function handleRemove(id) {
    const removedPost = posts.find((post) => post.id === id)
    setPosts((currentPosts) => currentPosts.filter((post) => post.id !== id))
    if (removedPost) {
      setFeedback(`Imagem ${removedPost.fileName} removida da prévia.`)
    }
  }

  function handleDragStart(event, id) {
    if (!id) {
      setDraggedId(null)
      return
    }
    setDraggedId(id)
    event.dataTransfer.effectAllowed = 'move'
    event.dataTransfer.setData('text/plain', id)
  }

  function handleDrop(event, targetId) {
    event.preventDefault()
    const sourceId = event.dataTransfer.getData('text/plain') || draggedId
    if (sourceId) {
      setPosts((currentPosts) => moveItem(currentPosts, sourceId, targetId))
      setFeedback('Ordem das imagens atualizada.')
    }
    setDraggedId(null)
  }

  return (
    <div className="app-shell">
      <header className="site-header">
        <a className="brand" href="#inicio" aria-label="Feed Preview, início">
          <span className="brand-mark" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
          </span>
          <span>feed preview</span>
        </a>
        <span className="prototype-pill">
          <span />
          Protótipo
        </span>
      </header>

      <main id="inicio">
        <section className="intro">
          <p className="eyebrow">PLANEJE COM LEVEZA</p>
          <h1>Seu próximo feed começa aqui.</h1>
          <p className="intro-copy">
            Experimente combinações de imagens antes de publicar. Esta prévia
            usa exemplos fictícios; suas imagens ficam somente nesta sessão.
          </p>
        </section>

        <div className="workspace">
          <aside className="guide-panel">
            <div className="guide-heading">
              <span className="guide-icon" aria-hidden="true">✳</span>
              <div>
                <p className="eyebrow">SEU ESPAÇO CRIATIVO</p>
                <h2>Teste uma ideia</h2>
              </div>
            </div>
            <p className="guide-copy">
              Adicione fotos e experimente a ordem que combina com a sua
              identidade visual.
            </p>
            <button className="add-button" type="button" onClick={openFilePicker}>
              <Icon name="plus" />
              Adicionar imagens
            </button>
            <p className="upload-note">JPG, PNG ou WebP · até 10 MB por imagem</p>

            <div className="guide-divider" />
            <ol className="guide-steps">
              <li>
                <span>01</span>
                <p>Escolha imagens do seu dispositivo</p>
              </li>
              <li>
                <span>02</span>
                <p>Arraste ou use as setas para mudar a ordem</p>
              </li>
              <li>
                <span>03</span>
                <p>Visualize a composição antes de publicar</p>
              </li>
            </ol>
            <div className="privacy-note">
              <span aria-hidden="true">↗</span>
              <p>Suas imagens não são enviadas nem salvas pelo protótipo.</p>
            </div>
          </aside>

          <section className="preview-panel" aria-label="Prévia do feed">
            <div className="profile-header">
              <div className="profile-avatar" aria-hidden="true">
                <span>ab</span>
              </div>
              <div className="profile-details">
                <h2>Ateliê Botânico</h2>
                <p>@ateliebotanico</p>
              </div>
              <span className="demo-badge">Perfil de exemplo</span>
            </div>

            <div className="feed-heading">
              <div>
                <p className="eyebrow">PRÉVIA DO PERFIL</p>
                <h2>Grade do feed <span>{posts.length}</span></h2>
              </div>
              <button
                className="add-button add-button--compact"
                type="button"
                onClick={openFilePicker}
              >
                <Icon name="plus" />
                <span>Adicionar</span>
              </button>
            </div>

            <div className="feed-grid">
              {posts.map((post, index) => (
                <FeedTile
                  key={post.id}
                  item={post}
                  index={index}
                  total={posts.length}
                  onMove={handleMove}
                  onRemove={handleRemove}
                  onDragStart={handleDragStart}
                  onDrop={handleDrop}
                />
              ))}
            </div>

            <div className="feed-footer">
              <span className="footer-sparkle" aria-hidden="true">✳</span>
              <p>Uma simulação visual — nada será publicado no Instagram.</p>
            </div>
            <p className="feedback" role="status" aria-live="polite">{feedback}</p>
          </section>
        </div>
      </main>

      <footer className="site-footer">
        <span>FEED PREVIEW</span>
        <span>Um protótipo independente para planejar com criatividade.</span>
      </footer>

      <input
        ref={fileInputRef}
        className="visually-hidden"
        type="file"
        accept="image/jpeg,image/png,image/webp"
        multiple
        onChange={handleFilesSelected}
        aria-label="Selecionar imagens para a prévia"
      />
    </div>
  )
}

export default App
