import { BUSINESS } from '../data/business'

export interface EnquiryValues {
  name: string
  phone: string
  checkIn: string
  checkOut: string
  guests: string
  message: string
}

export type EnquiryErrors = Partial<Record<keyof EnquiryValues, string>>

export const EMPTY_ENQUIRY: EnquiryValues = {
  name: '',
  phone: '',
  checkIn: '',
  checkOut: '',
  guests: '1',
  message: '',
}

/** Today's date in the visitor's local time, formatted yyyy-mm-dd for <input type="date">. */
export function todayISO(): string {
  const d = new Date()
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

function formatDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number)
  return `${d} ${MONTHS[m - 1]} ${y}`
}

export function validate(v: EnquiryValues): EnquiryErrors {
  const errors: EnquiryErrors = {}
  const today = todayISO()

  if (v.name.trim().length < 2) errors.name = 'Please enter your name.'

  const digits = v.phone.replace(/[\s\-()+]/g, '')
  const okPhone = /^\d{10}$/.test(digits) || /^91\d{10}$/.test(digits) || /^0\d{10}$/.test(digits)
  if (!v.phone.trim()) errors.phone = 'Please enter your phone number.'
  else if (!okPhone) errors.phone = 'Enter a valid 10-digit mobile number.'

  if (!v.checkIn) errors.checkIn = 'Please choose a check-in date.'
  else if (v.checkIn < today) errors.checkIn = 'Check-in date cannot be in the past.'

  if (!v.checkOut) errors.checkOut = 'Please choose a check-out date.'
  else if (v.checkIn && v.checkOut <= v.checkIn) errors.checkOut = 'Check-out must be after check-in.'

  const guests = Number(v.guests)
  if (!Number.isInteger(guests) || guests < 1 || guests > 20) errors.guests = 'Enter between 1 and 20 guests.'

  if (v.message.length > 500) errors.message = 'Please keep your message under 500 characters.'

  return errors
}

/** Builds a WhatsApp link with the enquiry pre-filled. Nothing is sent until the visitor presses send in WhatsApp. */
export function buildWhatsAppUrl(v: EnquiryValues): string {
  const lines = [
    `Hello ${BUSINESS.name}, I would like to enquire about a room.`,
    '',
    `Name: ${v.name.trim()}`,
    `Phone: ${v.phone.trim()}`,
    `Check-in: ${formatDate(v.checkIn)}`,
    `Check-out: ${formatDate(v.checkOut)}`,
    `Guests: ${v.guests}`,
  ]
  if (v.message.trim()) lines.push(`Message: ${v.message.trim()}`)
  return `${BUSINESS.whatsappBase}?text=${encodeURIComponent(lines.join('\n'))}`
}
