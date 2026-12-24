import type { Resume } from '../types'

// Resume buttons appear in the header, the introduction and the contact panel only when
// this list has an entry, so no dead link ships. To publish one, add the PDF at
//   public/resume/Anh_Duc_Tran_Resume.pdf
// and replace the empty list with:
//   [{ label: 'Download resume', href: '/resume/Anh_Duc_Tran_Resume.pdf', format: 'PDF' }]
export const resumes: Resume[] = []
