// 录音组件：录下那一刻的声音（最长 60 秒，到点静默自动停止），保存为 dataURL
// 删除录音后直接停止，不会自动开始录下一段；需要麦克风权限（HTTPS 或 localhost）

import { useEffect, useRef, useState } from 'react'
import { useI18n } from '../i18n/index.jsx'
import { useToast, IconWave } from './ui.jsx'

const MAX_SECONDS = 60

export function Recorder({ value, onChange }) {
  const toast = useToast()
  const { t } = useI18n()
  const [recording, setRecording] = useState(false)
  const [secs, setSecs] = useState(0)
  const recRef = useRef(null)
  const streamRef = useRef(null)
  const timerRef = useRef(null)
  const startedRef = useRef(0)
  const stoppedRef = useRef(false)

  const stopTracks = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop())
      streamRef.current = null
    }
  }

  // 停止录音（幂等：无论从按钮、60 秒到点、还是组件卸载触发，只执行一次）
  const stop = () => {
    if (stoppedRef.current) return
    stoppedRef.current = true
    if (timerRef.current) {
      clearInterval(timerRef.current)
      timerRef.current = null
    }
    const rec = recRef.current
    recRef.current = null
    if (rec && rec.state !== 'inactive') {
      rec.stop() // 触发 onstop → 保存
    } else {
      setRecording(false)
    }
  }

  const start = async () => {
    if (recRef.current) return // 已在录音中
    if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia) {
      toast.warn(t('recorder.toastUnsupported'))
      return
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      streamRef.current = stream
      const mime =
        typeof MediaRecorder !== 'undefined'
          ? ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4'].find((m) => MediaRecorder.isTypeSupported(m)) || ''
          : ''
      const rec = new MediaRecorder(
        stream,
        mime ? { mimeType: mime, audioBitsPerSecond: 32000 } : { audioBitsPerSecond: 32000 }
      )
      const chunks = []
      rec.ondataavailable = (e) => {
        if (e.data && e.data.size) chunks.push(e.data)
      }
      rec.onstop = () => {
        stopTracks()
        const blob = new Blob(chunks, { type: rec.mimeType || 'audio/webm' })
        const fr = new FileReader()
        fr.onload = () => {
          onChange(fr.result)
          setRecording(false)
        }
        fr.onerror = () => {
          toast.warn(t('recorder.toastSaveFail'))
          setRecording(false)
        }
        fr.readAsDataURL(blob)
      }
      recRef.current = rec
      stoppedRef.current = false
      startedRef.current = Date.now()
      setSecs(0)
      setRecording(true)
      rec.start()
      // 用真实流逝时间计时；到 60 秒静默自动停止（不弹提示）
      timerRef.current = setInterval(() => {
        const el = Math.floor((Date.now() - startedRef.current) / 1000)
        setSecs(Math.min(el, MAX_SECONDS))
        if (el >= MAX_SECONDS) stop()
      }, 250)
    } catch (e) {
      toast.warn(t('recorder.toastMic'))
    }
  }

  useEffect(
    () => () => {
      if (timerRef.current) clearInterval(timerRef.current)
      stopTracks()
    },
    []
  )

  const mm = String(Math.floor(secs / 60)).padStart(2, '0')
  const ss = String(secs % 60).padStart(2, '0')

  return (
    <div className="recorder">
      {recording ? (
        <div className="rec-row">
          <span className="rec-live">
            <span className="rec-dot" />
            {t('recorder.recording')}
          </span>
          <span className="rec-timer">
            {mm}:{ss} / 01:00
          </span>
          <button type="button" className="btn btn-danger-solid btn-small" onClick={stop}>
            {t('recorder.stop')}
          </button>
        </div>
      ) : value ? (
        <div className="rec-row">
          <div className="rec-audio">
            <IconWave size={16} />
            <audio controls src={value} preload="metadata" />
          </div>
          <button type="button" className="btn btn-ghost btn-small btn-danger" onClick={() => onChange(null)}>
            {t('recorder.delete')}
          </button>
        </div>
      ) : (
        <button type="button" className="btn btn-primary" onClick={start}>
          <IconWave size={16} />
          {t('recorder.start')}
        </button>
      )}
    </div>
  )
}
