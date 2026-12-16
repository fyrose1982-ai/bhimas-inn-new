import { BUSINESS } from '../data/business'

export default function Wordmark({ light = false }: { light?: boolean }) {
  return (
    <span className={`wordmark${light ? ' wordmark-light' : ''}`}>
      <span className="wordmark-name">{BUSINESS.name}</span>
      <span className="wordmark-tag">Chennai Central</span>
    </span>
  )
}
