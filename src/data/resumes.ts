import type { Resume } from '../types'

// The Download Resume buttons in Hero and Contact render only when this list is non-empty,
// so no dead link ships. To publish: add the latest PDF at
//   public/resume/Anh_Duc_Tran_Resume.pdf
// then replace the empty list below with:
//   [{ label: 'Download Resume', href: '/resume/Anh_Duc_Tran_Resume.pdf', format: 'PDF' }]
export const resumes: Resume[] = []
