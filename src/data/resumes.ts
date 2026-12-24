import type { Resume } from '../types'

// Resume buttons appear in the header, the introduction and the contact panel only when
// this list has an entry. The header and introduction use the first one.
export const resumes: Resume[] = [
  { label: 'Download resume', href: '/resume/Anh_Duc_Tran_Resume.pdf', format: 'PDF' },
]
