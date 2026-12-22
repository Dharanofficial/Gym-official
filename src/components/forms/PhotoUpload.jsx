import { useRef, useState } from 'react'
import { AlertCircle, Camera, ImagePlus, RotateCcw, Trash2, UploadCloud } from 'lucide-react'
import { cn } from '../../utils/helpers'

const ACCEPTED_TYPES = ['image/jpeg', 'image/png', 'image/webp']
const MAX_SIZE_MB = 5

function compressImageToDataUrl(file, maxDimension = 720, quality = 0.82) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onerror = () => reject(new Error('Could not read selected image file.'))
    reader.onload = () => {
      const img = new Image()
      img.onerror = () => reject(new Error('Invalid image data.'))
      img.onload = () => {
        const scale = Math.min(1, maxDimension / Math.max(img.width, img.height))
        const w = Math.round(img.width * scale)
        const h = Math.round(img.height * scale)
        const canvas = document.createElement('canvas')
        canvas.width = w
        canvas.height = h
        const ctx = canvas.getContext('2d')
        ctx.drawImage(img, 0, 0, w, h)
        resolve(canvas.toDataURL('image/jpeg', quality))
      }
      img.src = reader.result
    }
    reader.readAsDataURL(file)
  })
}

export default function PhotoUpload({
  variant = 'dropzone', // 'avatar' | 'dropzone' | 'banner'
  accent = 'lime', // 'lime' | 'crimson'
  value = '',
  defaultValue = '',
  label = 'Upload Photo',
  hint = 'Drag & drop or browse a high-resolution image',
  onChange,
  onReset,
  className = '',
}) {
  const inputRef = useRef(null)
  const [dragging, setDragging] = useState(false)
  const [processing, setProcessing] = useState(false)
  const [error, setError] = useState('')
  const [fileMeta, setFileMeta] = useState(null)

  const isCrimson = accent === 'crimson'
  const accentClass = isCrimson ? 'accent-crimson' : ''

  const processFile = async (file) => {
    setError('')
    if (!file) return
    if (!ACCEPTED_TYPES.includes(file.type)) {
      setError('Unsupported format. Please upload a JPG, PNG, or WEBP photo.')
      return
    }
    if (file.size > MAX_SIZE_MB * 1024 * 1024) {
      setError(`File exceeds ${MAX_SIZE_MB} MB limit. Choose a smaller image.`)
      return
    }
    setProcessing(true)
    try {
      const dataUrl = await compressImageToDataUrl(
        file,
        variant === 'banner' ? 1100 : variant === 'avatar' ? 420 : 760
      )
      setFileMeta({
        name: file.name,
        sizeKb: Math.max(1, Math.round(file.size / 1024)),
      })
      onChange?.(dataUrl, file)
    } catch (err) {
      setError(err.message || 'Unable to process photo.')
    } finally {
      setTimeout(() => setProcessing(false), 320)
    }
  }

  const handleDrop = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setDragging(false)
    const file = e.dataTransfer?.files?.[0]
    processFile(file)
  }

  const handlePick = () => inputRef.current?.click()
  const handleFileInput = (e) => {
    const file = e.target.files?.[0]
    processFile(file)
    e.target.value = ''
  }

  const handleReset = () => {
    setError('')
    setFileMeta(null)
    if (onReset) onReset()
    else onChange?.(defaultValue || '')
  }

  const hiddenInput = (
    <input
      ref={inputRef}
      type="file"
      accept="image/jpeg,image/png,image/webp"
      onChange={handleFileInput}
      className="mg-upload-input"
      aria-label={label}
    />
  )

  /* --------------------------------------------------------------
     STYLE 1: Athlete Profile Avatar Ring Uploader
  -------------------------------------------------------------- */
  if (variant === 'avatar') {
    return (
      <div className={className}>
        {hiddenInput}
        <div
          className={cn('mg-avatar-uploader', dragging && 'is-dragging')}
          onDragOver={(e) => {
            e.preventDefault()
            setDragging(true)
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={handleDrop}
        >
          <button
            type="button"
            onClick={handlePick}
            className={cn('mg-avatar-ring', accentClass)}
            title="Change profile photo"
          >
            <div className="mg-avatar-frame">
              {value ? (
                <img src={value} alt={label} />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-zinc-500">
                  <Camera className="w-6 h-6" />
                </div>
              )}
              <div className="mg-avatar-overlay">
                <Camera className="w-4 h-4" />
                <span>Edit</span>
              </div>
            </div>
            <span className={cn('mg-avatar-badge', accentClass)}>
              <Camera className="w-3.5 h-3.5" />
            </span>
          </button>

          <div className="flex-1 min-w-[180px]">
            <div className="font-display text-xl font-bold uppercase tracking-wide text-white">
              {label}
            </div>
            <p className="text-xs text-zinc-400 mt-0.5">{hint}</p>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handlePick}
                className={cn(
                  'px-3.5 py-1.5 rounded-lg text-[11px] font-bold uppercase tracking-wider cursor-pointer transition-colors',
                  isCrimson
                    ? 'bg-[#F44336] text-white hover:bg-[#ff5649]'
                    : 'bg-[#C6FF00] text-[#080808] hover:bg-[#d5ff33]'
                )}
              >
                Upload Photo
              </button>
              {(value || defaultValue) && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-[11px] font-semibold uppercase tracking-wider text-zinc-300 cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                  Reset
                </button>
              )}
            </div>
            {fileMeta && (
              <p className="text-[11px] text-[#C6FF00] mt-2 font-medium">
                Ready: {fileMeta.name} ({fileMeta.sizeKb} KB · saved locally)
              </p>
            )}
            {processing && <div className={cn('mg-upload-progress', accentClass)} />}
          </div>
        </div>
        {error && (
          <div className="mg-upload-error">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
            <span>{error}</span>
          </div>
        )}
      </div>
    )
  }

  /* --------------------------------------------------------------
     STYLE 3: Cinematic Wide Banner Cover Uploader
  -------------------------------------------------------------- */
  if (variant === 'banner') {
    return (
      <div className={className}>
        {hiddenInput}
        <div
          className={cn('mg-banner-uploader', dragging && 'is-dragging')}
          onDragOver={(e) => {
            e.preventDefault()
            setDragging(true)
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={handleDrop}
        >
          {value ? (
            <img src={value} alt={label} />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-zinc-500">
              <ImagePlus className="w-10 h-10" />
            </div>
          )}
          <div className="mg-banner-scrim" />

          <div className="mg-banner-toolbar">
            <div className="min-w-0">
              <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#C6FF00]">
                Banner Cover Style
              </div>
              <div className="font-display text-lg sm:text-xl font-bold uppercase text-white truncate">
                {fileMeta ? `${fileMeta.name} (${fileMeta.sizeKb} KB)` : label}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePick}
                className={cn(
                  'inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-[11px] font-bold uppercase tracking-wider cursor-pointer transition-colors',
                  isCrimson
                    ? 'bg-[#F44336] text-white hover:bg-[#ff5649]'
                    : 'bg-[#C6FF00] text-[#080808] hover:bg-[#d5ff33]'
                )}
              >
                <UploadCloud className="w-3.5 h-3.5" />
                Replace Cover
              </button>
              <button
                type="button"
                onClick={handleReset}
                aria-label="Reset cover image"
                className="p-2 rounded-xl bg-black/55 border border-white/15 text-zinc-200 hover:text-[#F44336] hover:border-[#F44336]/50 cursor-pointer transition-colors"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
          {processing && (
            <div className="absolute top-0 inset-x-0 px-4 pt-3">
              <div className={cn('mg-upload-progress', accentClass)} />
            </div>
          )}
        </div>
        {error && (
          <div className="mg-upload-error">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
            <span>{error}</span>
          </div>
        )}
      </div>
    )
  }

  /* --------------------------------------------------------------
     STYLE 2: Industrial Corner-Reticle Dropzone (Default)
  -------------------------------------------------------------- */
  return (
    <div className={className}>
      {hiddenInput}
      <div
        role="button"
        tabIndex={0}
        onClick={handlePick}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') handlePick()
        }}
        onDragOver={(e) => {
          e.preventDefault()
          setDragging(true)
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        className={cn('mg-dropzone', accentClass, dragging && 'is-dragging')}
      >
        {value ? (
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <div className="w-full sm:w-36 h-28 rounded-xl overflow-hidden border border-white/12 bg-black shrink-0">
              <img src={value} alt={label} className="w-full h-full object-cover object-top" />
            </div>
            <div className="flex-1 text-center sm:text-left min-w-0">
              <div className="font-display text-xl font-bold uppercase text-white truncate">{label}</div>
              <p className="text-xs text-zinc-400 mt-0.5">
                {fileMeta ? `${fileMeta.name} · ${fileMeta.sizeKb} KB` : 'Click or drag another file to replace'}
              </p>
              <div className="mt-3 flex flex-wrap justify-center sm:justify-start gap-2">
                <span className="mg-format-pill">JPG</span>
                <span className="mg-format-pill">PNG</span>
                <span className="mg-format-pill">WEBP</span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    handleReset()
                  }}
                  className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-[#F44336] hover:underline ml-1 cursor-pointer"
                >
                  <Trash2 className="w-3 h-3" />
                  Remove
                </button>
              </div>
              {processing && <div className={cn('mg-upload-progress', accentClass)} />}
            </div>
          </div>
        ) : (
          <div className="text-center py-3">
            <div className="mg-dropzone-icon">
              <UploadCloud className="w-6 h-6" />
            </div>
            <div className="font-display text-xl font-bold uppercase text-white">{label}</div>
            <p className="text-xs text-zinc-400 mt-1 max-w-sm mx-auto">{hint}</p>
            <div className="mt-3 flex items-center justify-center gap-1.5">
              <span className="mg-format-pill">JPG</span>
              <span className="mg-format-pill">PNG</span>
              <span className="mg-format-pill">WEBP</span>
              <span className="mg-format-pill">Max {MAX_SIZE_MB}MB</span>
            </div>
            {processing && <div className={cn('mg-upload-progress max-w-xs mx-auto', accentClass)} />}
          </div>
        )}
      </div>
      {error && (
        <div className="mg-upload-error">
          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
          <span>{error}</span>
        </div>
      )}
    </div>
  )
}
